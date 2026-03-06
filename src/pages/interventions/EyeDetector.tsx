import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle, VideoOff, Loader, ScanEye, Activity } from 'lucide-react';

declare global {
    interface Window {
        cv: any;
        FaceMesh: any;
        Camera: any;
        drawConnectors: any;
        drawLandmarks: any;
        FACEMESH_TESSELATION: any;
        FACEMESH_RIGHT_EYE: any;
        FACEMESH_LEFT_EYE: any;
    }
}

// 1D Kalman filter for smoothing noisy tracking data
class SimpleKalmanFilter {
    private q: number; // process noise
    private r: number; // measurement noise
    private p: number; // estimation error covariance
    private k: number; // kalman gain
    private x: number; // value

    constructor(initial_value: number, q: number = 0.05, r: number = 2.0, p: number = 1.0) {
        this.q = q;
        this.r = r;
        this.p = p;
        this.x = initial_value;
        this.k = 0;
    }

    update(measurement: number): number {
        this.p = this.p + this.q;
        this.k = this.p / (this.p + this.r);
        this.x = this.x + this.k * (measurement - this.x);
        this.p = (1 - this.k) * this.p;
        return this.x;
    }

    reset(initial_value: number) {
        this.x = initial_value;
        this.p = 1.0;
    }

    get value() { return this.x; }
    get error() { return this.p; }
}

export default function EyeDetector() {
    const navigate = useNavigate();
    const videoRef = useRef<HTMLVideoElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [isLoaded, setIsLoaded] = useState(false);
    const [hasCamera, setHasCamera] = useState<boolean | null>(null);
    const [isComplete, setIsComplete] = useState(false);
    const [detectionTime, setDetectionTime] = useState(0);

    // Live Analysis Metrics
    const [strainIndex, setStrainIndex] = useState(0);
    const [focusStability, setFocusStability] = useState(100);
    const [saccadeVelocity, setSaccadeVelocity] = useState(0);

    // Final Report Stats
    const [report, setReport] = useState<{ avgStrain: number, avgStability: number, peakVelocity: number } | null>(null);
    const [statusLog, setStatusLog] = useState<string[]>(["SYSTEM_READY", "INITIALIZING_AI_MESH"]);
    const [blinkCount, setBlinkCount] = useState(0);
    const [earValue, setEarValue] = useState(0.35);

    const metricsHistory = useRef<{ strain: number, stability: number, velocity: number }[]>([]);
    const lastEyeState = useRef(true); // true = open
    const blinkFrameCounter = useRef(0);
    const REQUIRED_DETECTION_TIME = 60;
    const earKalman = useRef(new SimpleKalmanFilter(0.3, 0.01, 0.1));
    const lastBlinkTime = useRef(0);
    const blinkRate = useRef(0);

    // 1. Wait for Libraries
    useEffect(() => {
        let checkCount = 0;
        const checkLibs = setInterval(() => {
            checkCount++;
            if (window.FaceMesh && window.Camera && window.drawConnectors) {
                clearInterval(checkLibs);
                setIsLoaded(true);
                setHasCamera(true);
            } else if (checkCount > 50) {
                clearInterval(checkLibs);
                console.warn("Neural libraries timeout - check connection");
            }
        }, 500);
        return () => clearInterval(checkLibs);
    }, []);

    // 2. Initialize MediaPipe FaceMesh
    useEffect(() => {
        if (!isLoaded || !videoRef.current || isComplete) return;

        console.log("INITIALIZING_FACEMESH_BIOMETRICS", { saccadeVelocity, earValue });

        const faceMesh = new window.FaceMesh({
            locateFile: (file: string) => `https://cdn.jsdelivr.net/npm/@mediapipe/face_mesh/${file}`
        });

        faceMesh.setOptions({
            maxNumFaces: 1,
            refineLandmarks: true,
            minDetectionConfidence: 0.6,
            minTrackingConfidence: 0.6
        });

        const onResults = (results: any) => {
            if (isComplete) return;
            const canvas = canvasRef.current;
            const video = videoRef.current;
            if (!canvas || !video) return;

            const ctx = canvas.getContext('2d');
            if (!ctx) return;

            ctx.clearRect(0, 0, canvas.width, canvas.height);

            if (results.multiFaceLandmarks && results.multiFaceLandmarks.length > 0) {
                const landmarks = results.multiFaceLandmarks[0];

                // Draw Face HUD
                window.drawConnectors(ctx, landmarks, window.FACEMESH_TESSELATION, { color: '#C0C0C070', lineWidth: 1 });
                window.drawConnectors(ctx, landmarks, window.FACEMESH_LEFT_EYE, { color: '#00f6ff', lineWidth: 2 });
                window.drawConnectors(ctx, landmarks, window.FACEMESH_RIGHT_EYE, { color: '#00f6ff', lineWidth: 2 });

                // EAR Calculation
                const getDist = (p1: any, p2: any) => Math.sqrt(Math.pow(p1.x - p2.x, 2) + Math.pow(p1.y - p2.y, 2));

                // Right Eye EAR
                const v1_r = getDist(landmarks[159], landmarks[145]);
                const v2_r = getDist(landmarks[158], landmarks[153]);
                const h_r = getDist(landmarks[33], landmarks[133]);
                const ear_r = (v1_r + v2_r) / (2.0 * h_r);

                // Left Eye EAR
                const v1_l = getDist(landmarks[386], landmarks[374]);
                const v2_l = getDist(landmarks[385], landmarks[373]);
                const h_l = getDist(landmarks[362], landmarks[263]);
                const ear_l = (v1_l + v2_l) / (2.0 * h_l);

                const avgEar = (ear_r + ear_l) / 2.0;
                const filteredEar = earKalman.current.update(avgEar);
                setEarValue(filteredEar);

                // Detect Blinks
                const BLINK_THRESHOLD = 0.22;
                if (filteredEar < BLINK_THRESHOLD) {
                    blinkFrameCounter.current++;
                    if (lastEyeState.current && blinkFrameCounter.current >= 2) {
                        setBlinkCount(prev => prev + 1);
                        setStatusLog(prev => [...prev.slice(-3), "BLINK_DETECTED"]);
                        lastBlinkTime.current = Date.now();
                        lastEyeState.current = false;
                    }
                } else if (filteredEar > 0.25) {
                    lastEyeState.current = true;
                    blinkFrameCounter.current = 0;
                }

                // Metrics
                setDetectionTime(prev => prev + 1);
                const jitter = Math.abs(avgEar - filteredEar) * 60;
                const currentStrain = Math.min(100, 15 + jitter * 2.5);
                const currentStability = Math.max(0, 100 - jitter * 6);
                const currentVelocity = Math.abs(landmarks[1].x - 0.5) * 250;

                setStrainIndex(currentStrain);
                setFocusStability(currentStability);
                setSaccadeVelocity(currentVelocity);
                metricsHistory.current.push({ strain: currentStrain, stability: currentStability, velocity: currentVelocity });

                if (statusLog[statusLog.length - 1] !== "ANALYZING_OPTICS")
                    setStatusLog(prev => [...prev.slice(-3), "ANALYZING_OPTICS"]);

                if (detectionTime >= REQUIRED_DETECTION_TIME) {
                    const h = metricsHistory.current;
                    setReport({
                        avgStrain: h.reduce((a, b) => a + b.strain, 0) / (h.length || 1),
                        avgStability: h.reduce((a, b) => a + b.stability, 0) / (h.length || 1),
                        peakVelocity: Math.max(...(h.map(x => x.velocity).length ? h.map(x => x.velocity) : [0]))
                    });
                    setIsComplete(true);
                }
            } else {
                setStatusLog(prev => [...prev.slice(-3), "SEARCHING_FOR_BIO_ENTITY"]);
                setDetectionTime(prev => Math.max(0, prev - 1));
            }

            if (lastBlinkTime.current > 0) {
                const durationSec = (Date.now() - lastBlinkTime.current) / 1000;
                blinkRate.current = (blinkCount / (durationSec / 60)) || 0;
            }
        };

        const camera = new window.Camera(videoRef.current, {
            onFrame: async () => {
                if (!isComplete && videoRef.current) {
                    await faceMesh.send({ image: videoRef.current });
                }
            },
            width: 640,
            height: 480
        });
        camera.start();

        faceMesh.onResults(onResults);

        return () => {
            camera.stop();
            faceMesh.close();
        };
    }, [isLoaded, isComplete]);

    const handleFinish = () => {
        const preferred = localStorage.getItem('preferred_intervention') || 'puzzle';
        navigate(`/intervention/${preferred}`);
    };

    const progressPercent = Math.min((detectionTime / REQUIRED_DETECTION_TIME) * 100, 100);

    return (
        <div className="app-container" style={{ position: 'relative', overflow: 'hidden', display: 'flex', flexDirection: 'column', height: '100vh', background: '#0b0c10' }}>
            <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1.5rem 0', zIndex: 10 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <div className="pulse-active" style={{ padding: '0.75rem', background: 'rgba(0, 246, 255, 0.1)', borderRadius: '12px', border: '1px solid rgba(0, 246, 255, 0.2)' }}>
                        <ScanEye size={28} color="#00f6ff" />
                    </div>
                    <div>
                        <h2 style={{ margin: 0, fontSize: '1.75rem', color: '#fff' }}>Neural-Mesh Scan</h2>
                        <p style={{ color: 'rgba(255,255,255,0.5)', margin: 0, fontSize: '0.9rem' }}>MediaPipe AI Facial Landmark Analysis</p>
                    </div>
                </div>
                <div style={{ padding: '0.5rem 1.5rem', background: 'rgba(0, 246, 255, 0.1)', borderRadius: '20px', fontWeight: 800, border: '1px solid rgba(0, 246, 255, 0.3)', color: '#00f6ff', fontSize: '1.2rem' }}>
                    {Math.round(progressPercent)}%
                </div>
            </header>

            <div style={{
                flex: 1, position: 'relative', background: '#13151a', borderRadius: '30px', border: '1px solid rgba(255,255,255,0.05)',
                boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)', overflow: 'hidden', marginBottom: '2rem', display: 'flex', alignItems: 'center', justifyContent: 'center'
            }}>
                {!isLoaded && (
                    <div style={{ textAlign: 'center', color: '#fff', zIndex: 20 }}>
                        <Loader className="animate-spin" size={48} color="#00f6ff" style={{ marginBottom: '1rem' }} />
                        <p style={{ letterSpacing: '2px', fontWeight: 600 }}>BOOTING_MEDIA_PIE_ENGINE...</p>
                    </div>
                )}

                {isLoaded && hasCamera === false && (
                    <div style={{ textAlign: 'center', color: '#fff', zIndex: 20, padding: '2rem' }}>
                        <VideoOff size={48} color="#ff3e3e" style={{ marginBottom: '1.5rem' }} />
                        <h3 style={{ marginBottom: '1rem' }}>Webcam Access Required</h3>
                        <button className="btn btn-secondary" onClick={handleFinish}>Proceed to Manual Protocol</button>
                    </div>
                )}

                {!isComplete && (
                    <>
                        <video ref={videoRef} autoPlay playsInline muted
                            style={{ position: 'absolute', width: '100%', height: '100%', objectFit: 'cover', filter: 'brightness(0.6) contrast(1.2) grayscale(0.2)', transform: 'scaleX(-1)' }}
                        />
                        <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(circle, transparent 30%, rgba(0,0,0,0.6) 100%)', zIndex: 2 }} />
                        <canvas ref={canvasRef} width="640" height="480"
                            style={{ position: 'absolute', width: '100%', height: '100%', objectFit: 'cover', zIndex: 4, transform: 'scaleX(-1)' }}
                        />

                        {detectionTime > 0 && (
                            <div className="animate-fade-in" style={{
                                position: 'absolute', top: '2rem', left: '2rem', zIndex: 10, background: 'rgba(10, 11, 16, 0.75)',
                                backdropFilter: 'blur(12px)', border: '1px solid rgba(0, 246, 255, 0.3)', borderRadius: '15px', padding: '1.5rem', width: '240px'
                            }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
                                    <Activity size={16} color="#00f6ff" />
                                    <span style={{ fontSize: '0.8rem', fontWeight: 800, color: '#00f6ff', letterSpacing: '1px' }}>BIO_SIGNAL_LIVE</span>
                                </div>
                                <Metric label="Neural Strain" value={strainIndex} color={strainIndex > 70 ? '#ff3e3e' : '#bd00ff'} />
                                <Metric label="Focus Stability" value={focusStability} color="#00f6ff" />
                                <div style={{ marginTop: '0.5rem', display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: 'rgba(255,255,255,0.5)' }}>
                                    <span>Blink Rate</span>
                                    <span style={{ color: '#00f6ff' }}>{Math.round(blinkRate.current)} / min</span>
                                </div>
                                <div style={{ marginTop: '1rem', borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '1rem' }}>
                                    {statusLog.map((log, idx) => (
                                        <div key={idx} style={{ fontSize: '0.65rem', color: idx === statusLog.length - 1 ? '#00f6ff' : 'rgba(255,255,255,0.3)', marginBottom: '2px', fontFamily: 'monospace' }}>
                                            &gt; {log}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                    </>
                )}

                {isComplete && report && (
                    <div className="animate-fade-in" style={{ zIndex: 20, textAlign: 'center', padding: '3rem' }}>
                        <div style={{ width: '90px', height: '90px', borderRadius: '50%', background: 'rgba(56, 176, 0, 0.1)', border: '1px solid #38b000', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 2rem' }}>
                            <CheckCircle size={48} color="#38b000" />
                        </div>
                        <h2 style={{ color: '#fff', fontSize: '2rem', marginBottom: '1rem' }}>Scan Verified</h2>
                        <div style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '20px', padding: '2rem', marginBottom: '2.5rem', maxWidth: '400px', textAlign: 'left', margin: '0 auto 2.5rem' }}>
                            <ReportRow label="Signal Stability" value={`${report.avgStability.toFixed(1)}%`} />
                            <ReportRow label="Avg Neural Strain" value={`${report.avgStrain.toFixed(1)}%`} />
                            <div style={{ marginTop: '1.5rem', paddingTop: '1.5rem', borderTop: '1px solid rgba(255,255,255,0.1)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <span style={{ fontSize: '1.2rem', fontWeight: 700, color: '#fff' }}>Focus Score</span>
                                <span style={{ fontSize: '2.5rem', fontWeight: 900, color: '#00f6ff' }}>{Math.round((report.avgStability * 0.7) + (100 - report.avgStrain) * 0.3)}</span>
                            </div>
                        </div>
                        <button className="btn btn-primary" onClick={handleFinish} style={{ minWidth: '240px' }}>Initiate Protocol</button>
                    </div>
                )}
            </div>
        </div>
    );
}

function Metric({ label, value, color }: { label: string, value: number, color: string }) {
    return (
        <div style={{ marginBottom: '1rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', marginBottom: '0.4rem' }}>
                <span style={{ color: 'rgba(255,255,255,0.6)' }}>{label}</span>
                <span style={{ color, fontWeight: 700 }}>{Math.round(value)}%</span>
            </div>
            <div style={{ width: '100%', height: '5px', background: 'rgba(255,255,255,0.1)', borderRadius: '3px', overflow: 'hidden' }}>
                <div style={{ width: `${value}%`, height: '100%', background: color, transition: 'width 0.3s' }} />
            </div>
        </div>
    );
}

function ReportRow({ label, value }: { label: string, value: string }) {
    return (
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.8rem' }}>
            <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.95rem' }}>{label}</span>
            <span style={{ color: '#fff', fontWeight: 600 }}>{value}</span>
        </div>
    );
}

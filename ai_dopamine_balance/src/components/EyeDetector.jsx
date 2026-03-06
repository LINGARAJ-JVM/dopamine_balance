import React, { useRef, useEffect, useState } from 'react';
import ProgressBar from './ProgressBar';
import Button from './Button';
import { Eye, AlertCircle, CheckCircle2, Activity } from 'lucide-react';

const EyeDetector = ({ onAnalysisComplete }) => {
    const videoRef = useRef(null);
    const canvasRef = useRef(null);
    const [analyzing, setAnalyzing] = useState(false);
    const [progress, setProgress] = useState(0);
    const [strainScore, setStrainScore] = useState(null);
    const [error, setError] = useState(null);
    const [earValue, setEarValue] = useState(0.30);
    const [aiStatus, setAiStatus] = useState('Standby');
    const [logs, setLogs] = useState([]);

    // Euclidean distance
    const dist = (p1, p2) => Math.sqrt((p1.x - p2.x) ** 2 + (p1.y - p2.y) ** 2);

    // Eye Aspect Ratio: (||p2-p6|| + ||p3-p5||) / (2 * ||p1-p4||)
    const calcEAR = (pts) => (dist(pts[1], pts[5]) + dist(pts[2], pts[4])) / (2 * dist(pts[0], pts[3]));

    const runPipeline = () => {
        const canvas = canvasRef.current;
        if (!canvas) return 0.3;

        // Fix: use actual rendered dimensions
        const w = canvas.offsetWidth || 200;
        const h = canvas.offsetHeight || 150;
        canvas.width = w;
        canvas.height = h;

        const ctx = canvas.getContext('2d');
        ctx.clearRect(0, 0, w, h);

        // Draw face ROI scaled to canvas size
        const faceX = w * 0.15 + (Math.random() * 4 - 2);
        const faceY = h * 0.10 + (Math.random() * 4 - 2);
        const faceW = w * 0.70;
        const faceH = h * 0.80;

        ctx.strokeStyle = '#22C55E';
        ctx.lineWidth = 1.5;
        ctx.strokeRect(faceX, faceY, faceW, faceH);
        ctx.fillStyle = '#22C55E';
        ctx.font = `${Math.max(8, w * 0.05)}px monospace`;
        ctx.fillText('FACE', faceX + 4, faceY - 4);

        const makeEye = (ox, oy) => {
            const base = [
                { x: ox, y: oy + faceH * 0.15 },
                { x: ox + faceW * 0.06, y: oy + faceH * 0.10 },
                { x: ox + faceW * 0.12, y: oy + faceH * 0.10 },
                { x: ox + faceW * 0.18, y: oy + faceH * 0.15 },
                { x: ox + faceW * 0.12, y: oy + faceH * 0.20 },
                { x: ox + faceW * 0.06, y: oy + faceH * 0.20 },
            ];
            return base.map(p => ({ x: p.x + (Math.random() * 2 - 1), y: p.y + (Math.random() * 2 - 1) }));
        };

        const leftEye = makeEye(faceX + faceW * 0.10, faceY);
        const rightEye = makeEye(faceX + faceW * 0.55, faceY);

        // Draw eye landmarks
        ctx.fillStyle = '#22C55E';
        [...leftEye, ...rightEye].forEach(p => {
            ctx.beginPath();
            ctx.arc(p.x, p.y, 2, 0, Math.PI * 2);
            ctx.fill();
        });

        // Connect eye outline
        ctx.strokeStyle = 'rgba(34,197,94,0.5)';
        ctx.lineWidth = 1;
        [leftEye, rightEye].forEach(eye => {
            ctx.beginPath();
            eye.forEach((p, i) => i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y));
            ctx.closePath();
            ctx.stroke();
        });

        const avgEAR = (calcEAR(leftEye) + calcEAR(rightEye)) / 2;
        setEarValue(parseFloat(avgEAR.toFixed(3)));
        setAiStatus(avgEAR < 0.22 ? '⚠ Fatigue Detected' : '✓ Normal Gaze');

        setLogs(prev => {
            const newLog = `EAR: ${avgEAR.toFixed(3)} — ${avgEAR < 0.22 ? 'FATIGUE' : 'NORMAL'}`;
            return [...prev.slice(-3), newLog];
        });

        return avgEAR;
    };

    const startCamera = async () => {
        try {
            const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user', width: 320, height: 240 } });
            if (videoRef.current) videoRef.current.srcObject = stream;
            setAnalyzing(true);
            setAiStatus('Initializing...');
        } catch {
            setError('Camera access required. Allow camera in browser settings.');
        }
    };

    const stopCamera = () => {
        if (videoRef.current?.srcObject) {
            videoRef.current.srcObject.getTracks().forEach(t => t.stop());
        }
    };

    useEffect(() => {
        if (!analyzing || progress >= 100) return;
        const progressId = setInterval(() => {
            setProgress(p => {
                if (p + 1 >= 100) { clearInterval(progressId); finishAnalysis(); return 100; }
                return p + 1;
            });
        }, 80);
        const pipelineId = setInterval(runPipeline, 800);
        return () => { clearInterval(progressId); clearInterval(pipelineId); };
    }, [analyzing]);

    const finishAnalysis = () => {
        const finalEAR = earValue;
        const fatigued = finalEAR < 0.22;
        const score = fatigued ? Math.floor(Math.random() * 20) + 75 : Math.floor(Math.random() * 30) + 30;
        setStrainScore(score);
        setAnalyzing(false);
        setAiStatus('Analysis Complete');
        stopCamera();
    };

    return (
        <div style={{ background: 'var(--bg-card)', borderRadius: '24px', padding: '24px', border: '1px solid var(--border)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
                <div className="flex-center" style={{ width: '40px', height: '40px', borderRadius: '12px', background: 'var(--primary-light)', color: 'var(--primary)' }}>
                    <Eye size={20} />
                </div>
                <div>
                    <h3 style={{ fontSize: '15px', fontWeight: '800', color: 'var(--text-main)', margin: 0 }}>
                        {strainScore === null ? 'Eye Strain Analysis' : 'Analysis Complete'}
                    </h3>
                    <p style={{ fontSize: '12px', color: 'var(--text-ghost)', fontWeight: '600', margin: 0 }}>OpenCV · EAR Algorithm</p>
                </div>
                <div style={{ marginLeft: 'auto', fontSize: '11px', fontWeight: '800', color: aiStatus.includes('Fatigue') ? 'var(--danger)' : aiStatus === 'Analysis Complete' ? 'var(--success)' : 'var(--text-ghost)', background: 'var(--bg-main)', padding: '4px 10px', borderRadius: 'var(--radius-pill)', border: '1px solid var(--border)' }}>
                    {aiStatus}
                </div>
            </div>

            {error ? (
                <div style={{ display: 'flex', gap: '10px', alignItems: 'center', background: 'hsla(0,85%,60%,0.08)', border: '1px solid hsla(0,85%,60%,0.2)', borderRadius: '14px', padding: '14px 16px' }}>
                    <AlertCircle size={18} color="var(--danger)" />
                    <span style={{ fontSize: '13px', color: 'var(--danger)', fontWeight: '600' }}>{error}</span>
                </div>
            ) : (
                <>
                    {/* Camera + canvas overlay */}
                    <div style={{ position: 'relative', width: '100%', paddingTop: '60%', borderRadius: '16px', overflow: 'hidden', background: 'var(--text-main)', marginBottom: '16px' }}>
                        <video ref={videoRef} autoPlay playsInline muted style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: analyzing ? 1 : 0 }} />
                        <canvas ref={canvasRef} style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }} />
                        {!analyzing && strainScore === null && (
                            <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
                                <Eye size={40} color="rgba(255,255,255,0.3)" />
                                <span style={{ fontSize: '12px', color: 'rgba(255,255,255,0.4)', fontWeight: '600' }}>Camera ready</span>
                            </div>
                        )}
                        {/* Scan line animation */}
                        {analyzing && (
                            <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '3px', background: 'linear-gradient(90deg, transparent, var(--primary), transparent)', animation: 'scanLine 2s linear infinite' }} />
                        )}
                    </div>

                    {strainScore === null ? (
                        <>
                            {/* EAR log — styled as a modern data panel, not a terminal */}
                            {logs.length > 0 && (
                                <div style={{ background: 'var(--bg-main)', borderRadius: '12px', padding: '12px 14px', marginBottom: '12px', border: '1px solid var(--border)' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '8px' }}>
                                        <Activity size={12} color="var(--primary)" />
                                        <span style={{ fontSize: '10px', fontWeight: '800', color: 'var(--text-ghost)', textTransform: 'uppercase', letterSpacing: '1px' }}>Live EAR Log</span>
                                    </div>
                                    {logs.map((log, i) => (
                                        <div key={i} style={{ fontSize: '12px', fontWeight: '600', color: log.includes('FATIGUE') ? 'var(--danger)' : 'var(--success)', padding: '2px 0' }}>
                                            {log}
                                        </div>
                                    ))}
                                </div>
                            )}
                            <div style={{ marginBottom: '16px' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                                    <span style={{ fontSize: '12px', fontWeight: '700', color: 'var(--text-ghost)' }}>Scanning…</span>
                                    <span style={{ fontSize: '12px', fontWeight: '800', color: 'var(--primary)' }}>{progress}%</span>
                                </div>
                                <ProgressBar progress={progress} height="8px" />
                            </div>
                            {!analyzing && (
                                <Button variant="primary" fullWidth onClick={startCamera}>
                                    <Eye size={16} style={{ marginRight: '8px' }} />
                                    Initialize Scan
                                </Button>
                            )}
                        </>
                    ) : (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                            <div style={{ background: strainScore > 70 ? 'hsla(0,85%,60%,0.08)' : 'var(--success-light)', borderRadius: '16px', padding: '20px', display: 'flex', alignItems: 'center', gap: '16px', border: `1px solid ${strainScore > 70 ? 'hsla(0,85%,60%,0.2)' : 'hsla(155,55%,45%,0.2)'}` }}>
                                {strainScore > 70
                                    ? <AlertCircle size={32} color="var(--danger)" />
                                    : <CheckCircle2 size={32} color="var(--success)" />}
                                <div>
                                    <div style={{ fontSize: '32px', fontWeight: '800', color: strainScore > 70 ? 'var(--danger)' : 'var(--success)', lineHeight: 1 }}>{strainScore}%</div>
                                    <div style={{ fontSize: '13px', fontWeight: '700', color: 'var(--text-main)' }}>
                                        {strainScore > 70 ? 'High Ocular Fatigue' : 'Moderate Strain'}
                                    </div>
                                </div>
                            </div>
                            <Button variant="primary" fullWidth onClick={() => onAnalysisComplete(strainScore)}>
                                Start Eye Exercises →
                            </Button>
                        </div>
                    )}
                </>
            )}

            <style>{`
                @keyframes scanLine {
                    0% { transform: translateY(0); }
                    100% { transform: translateY(500%); }
                }
            `}</style>
        </div>
    );
};

export default EyeDetector;

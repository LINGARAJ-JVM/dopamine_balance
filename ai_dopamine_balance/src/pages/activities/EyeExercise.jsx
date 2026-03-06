import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, Sparkles, Clock } from 'lucide-react';
import ProgressBar from '../../components/ProgressBar';
import Button from '../../components/Button';
import Card from '../../components/Card';
import EyeDetector from '../../components/EyeDetector';

const EyeExercise = () => {
    const navigate = useNavigate();
    const [instruction, setInstruction] = useState('Follow the focus point with your eyes');
    const [timeLeft, setTimeLeft] = useState(60);
    const [isComplete, setIsComplete] = useState(false);

    useEffect(() => {
        const sequence = [
            'Follow the focus point with your eyes',
            'Blink slowly... release tension...',
            'Look away at the distance for 5 seconds'
        ];
        let i = 0;
        const interval = setInterval(() => {
            i = (i + 1) % sequence.length;
            setInstruction(sequence[i]);
        }, 10000);

        const timer = setInterval(() => {
            setTimeLeft(prev => {
                if (prev <= 1) {
                    clearInterval(timer);
                    clearInterval(interval);
                    setIsComplete(true);
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);

        return () => {
            clearInterval(interval);
            clearInterval(timer);
        };
    }, []);

    if (isComplete) {
        return (
            <div style={{
                minHeight: '100vh',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: 'var(--bg-main)',
                padding: '32px'
            }}>
                <div style={{ position: 'absolute', top: '0', left: '0', width: '100%', height: '100%', background: 'radial-gradient(circle at center, var(--success-light) 0%, transparent 70%)', opacity: 0.3, zIndex: 0 }} />

                <Card style={{ textAlign: 'center', maxWidth: '440px', padding: '48px 32px', position: 'relative', zIndex: 1 }}>
                    <div className="flex-center" style={{ width: '88px', height: '88px', borderRadius: '32px', background: 'var(--success-light)', color: 'var(--success)', margin: '0 auto 32px' }}>
                        <CheckCircle2 size={48} />
                    </div>
                    <h2 style={{ fontSize: '28px', fontWeight: '800', color: 'var(--text-main)', margin: '0 0 12px' }}>Recovery Complete</h2>
                    <p style={{ fontSize: '16px', color: 'var(--text-light)', fontWeight: '500', lineHeight: '1.6', marginBottom: '40px' }}>
                        Your ocular system is now recalibrated. Focus levels have been restored to optimal parameters.
                    </p>
                    <Button variant="primary" fullWidth size="large" onClick={() => navigate('/dashboard')}>
                        Return to Dashboard
                    </Button>
                </Card>
            </div>
        );
    }

    return (
        <div style={{
            minHeight: '100vh',
            background: 'var(--bg-main)',
            display: 'flex',
            flexDirection: 'column',
            padding: '32px 24px',
            position: 'relative',
            overflow: 'hidden'
        }}>
            {/* Animated Background Subtle Gradient */}
            <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: '600px', height: '600px', background: 'radial-gradient(circle, var(--primary-light) 0%, transparent 70%)', opacity: 0.15, zIndex: 0 }} />

            <header style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '40px', position: 'relative', zIndex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                    <button onClick={() => navigate(-1)} style={{ width: '40px', height: '40px', borderRadius: '12px', background: 'var(--bg-card)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-main)', border: '1px solid var(--border)' }}>
                        <ArrowLeft size={20} />
                    </button>
                    <h2 style={{ fontSize: '18px', fontWeight: '800', color: 'var(--text-main)', margin: 0 }}>Ocular Calibration</h2>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', background: 'var(--primary-light)', padding: '8px 16px', borderRadius: 'var(--radius-pill)', color: 'var(--primary)', fontWeight: '800', fontSize: '15px' }}>
                    <Clock size={16} />
                    {timeLeft}s
                </div>
            </header>

            <div style={{ position: 'relative', zIndex: 1, marginBottom: '48px' }}>
                <ProgressBar progress={((60 - timeLeft) / 60) * 100} height="8px" />
            </div>

            <main style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', position: 'relative', zIndex: 1 }}>

                <div style={{ textAlign: 'center', maxWidth: '320px', marginBottom: '60px' }}>
                    <h3 style={{ fontSize: '22px', fontWeight: '800', color: 'var(--text-main)', marginBottom: '12px', transition: 'var(--transition)' }}>
                        {instruction}
                    </h3>
                    <div style={{ height: '4px', width: '40px', background: 'var(--primary)', borderRadius: '2px', margin: '0 auto' }} />
                </div>

                <style>
                    {`
                    @keyframes smoothFigureEight {
                        0% { transform: translate(0, 0); }
                        25% { transform: translate(120px, -60px); }
                        50% { transform: translate(0, 0); }
                        75% { transform: translate(-120px, 60px); }
                        100% { transform: translate(0, 0); }
                    }
                    `}
                </style>

                <div style={{ position: 'relative', width: '320px', height: '320px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    {/* Path Indicator (Optional / Subtle) */}
                    <div style={{ position: 'absolute', width: '100%', height: '100%', borderRadius: '50%', border: '1px dashed var(--border)', opacity: 0.5 }} />

                    {/* Focus Point */}
                    <div style={{
                        width: '32px',
                        height: '32px',
                        borderRadius: '12px',
                        backgroundColor: 'var(--primary)',
                        boxShadow: '0 0 30px hsla(var(--primary-h), var(--primary-s), var(--primary-l), 0.6)',
                        animation: 'smoothFigureEight 8s infinite ease-in-out',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                    }}>
                        <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'white' }} />
                    </div>
                </div>

                <div style={{ marginTop: '60px', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '24px' }}>
                    <div style={{ width: '160px', transform: 'scale(0.8)', opacity: 0.8 }}>
                        <EyeDetector onAnalysisComplete={() => { }} />
                    </div>
                    <p style={{ fontSize: '13px', color: 'var(--text-light)', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '1px' }}>
                        Neural Synchronization in Progress
                    </p>
                </div>

            </main>
        </div>
    );
};

export default EyeExercise;

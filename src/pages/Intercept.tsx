import { useNavigate } from 'react-router-dom';
import { ShieldAlert, ArrowRight } from 'lucide-react';
import { useEffect, useState } from 'react';

export default function Intercept() {
    const navigate = useNavigate();
    const [countdown, setCountdown] = useState(3);

    useEffect(() => {
        if (countdown > 0) {
            const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
            return () => clearTimeout(timer);
        }
    }, [countdown]);

    const proceedToIntervention = () => {
        // We always do Eye Detector first as a mandatory health check
        navigate('/intervention/eye');
    };

    const preferred = localStorage.getItem('preferred_intervention') || 'puzzle';
    const nextActivityName = preferred === 'chess' ? 'Chess Tactics' : 'Logic Puzzle';

    return (
        <div className="centered-view animate-fade-in" style={{ backgroundColor: 'rgba(239, 35, 60, 0.05)', minHeight: '100vh' }}>
            <div className="glass-panel" style={{ textAlign: 'center', borderColor: 'rgba(239, 35, 60, 0.2)', padding: '4rem 2rem', width: '100%', maxWidth: '500px' }}>

                <div style={{ animation: 'pulse-glow 2s infinite', borderRadius: '50%', display: 'inline-block', marginBottom: '2rem' }}>
                    <ShieldAlert size={80} color="var(--color-accent-danger)" />
                </div>

                <h1 style={{ color: 'var(--color-text-primary)' }}>Time Threshold Reached</h1>
                <p style={{ color: 'var(--color-text-secondary)', fontSize: '1.1rem', marginBottom: '3rem' }}>
                    You've exceeded your 120-minute daily limit for high-dopamine activities. It's time to take a break.
                </p>

                <div style={{ background: 'rgba(255,255,255,0.05)', padding: '1.5rem', borderRadius: 'var(--radius-md)', marginBottom: '2rem', textAlign: 'left' }}>
                    <p style={{ margin: 0, fontWeight: 600, fontSize: '0.8rem', color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase' }}>Protocol Sequence:</p>
                    <div style={{ marginTop: '1rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                        <div style={{ width: '8px', height: '8px', background: 'var(--color-accent-cyan)', borderRadius: '50%' }}></div>
                        <p style={{ fontSize: '1rem', color: '#fff', margin: 0 }}>Step 1: Mandatory Visual Reset</p>
                    </div>
                    <div style={{ marginTop: '0.5rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                        <div style={{ width: '8px', height: '8px', background: 'rgba(255,255,255,0.2)', borderRadius: '50%' }}></div>
                        <p style={{ fontSize: '1rem', color: 'var(--color-text-secondary)', margin: 0 }}>Step 2: {nextActivityName}</p>
                    </div>
                </div>

                <button
                    className="btn btn-primary"
                    style={{ width: '100%', height: '54px' }}
                    onClick={proceedToIntervention}
                    disabled={countdown > 0}
                >
                    {countdown > 0 ? `Preparing in ${countdown}...` : (
                        <>Begin <ArrowRight size={20} /></>
                    )}
                </button>

            </div>
        </div>
    );
}

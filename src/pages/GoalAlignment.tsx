import { useNavigate } from 'react-router-dom';
import { CheckCircle2, X } from 'lucide-react';

export default function GoalAlignment() {
    const navigate = useNavigate();

    const handleStickToGoal = () => {
        // "Close" the target app and return to dashboard
        navigate('/dashboard');
    };

    return (
        <div className="centered-view animate-fade-in" style={{
            background: 'radial-gradient(circle at center, #1b1e2e 0%, #0b0c10 100%)',
            overflow: 'hidden'
        }}>
            {/* Ambient Background Aura */}
            <div style={{
                position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)',
                width: '600px', height: '600px', background: 'var(--color-accent-purple)',
                filter: 'blur(150px)', opacity: 0.1, borderRadius: '50%', animation: 'pulse 4s infinite ease-in-out',
                pointerEvents: 'none'
            }}></div>

            <div className="glass-panel" style={{ width: '100%', maxWidth: '500px', textAlign: 'center', padding: '4rem 2rem', position: 'relative', zIndex: 1 }}>

                <h2 style={{ marginBottom: '2rem', color: 'var(--color-text-primary)', fontSize: '2rem', letterSpacing: '-0.5px' }}>Pattern Interrupted</h2>

                <div style={{ background: 'rgba(255,255,255,0.03)', padding: '2rem', borderRadius: 'var(--radius-md)', marginBottom: '3rem', borderLeft: '4px solid var(--color-accent-purple)' }}>
                    <p style={{ fontSize: '0.875rem', color: 'var(--color-text-secondary)', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '1rem' }}>
                        Remember your goal:
                    </p>
                    <p style={{ fontSize: '1.25rem', fontStyle: 'italic', margin: 0, lineHeight: 1.5 }}>
                        "{localStorage.getItem('dopamine_motivation') || "I want to regain control over my time and focus."}"
                    </p>
                </div>

                <p style={{ color: 'var(--color-text-secondary)', marginBottom: '3rem' }}>
                    You've successfully taken a break. Are you ready to close the distracting app?
                </p>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    <button
                        className="btn btn-primary"
                        style={{ width: '100%', padding: '1rem', fontSize: '1.1rem' }}
                        onClick={handleStickToGoal}
                    >
                        <CheckCircle2 style={{ marginRight: '0.5rem' }} /> Yes, Return to Dashboard
                    </button>

                    <button
                        className="btn btn-secondary"
                        style={{ width: '100%', border: 'none', color: 'var(--color-text-secondary)' }}
                        onClick={() => navigate('/dashboard')}
                    >
                        <X style={{ marginRight: '0.5rem' }} size={18} /> I need 5 more minutes (Snooze)
                    </button>
                </div>

            </div>
        </div>
    );
}

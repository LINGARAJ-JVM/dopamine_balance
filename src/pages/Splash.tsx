import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Activity } from 'lucide-react';

export default function Splash() {
    const navigate = useNavigate();

    useEffect(() => {
        // Simulate loading background services
        const timer = setTimeout(() => {
            navigate('/auth');
        }, 2500);
        return () => clearTimeout(timer);
    }, [navigate]);

    return (
        <div className="centered-view">
            <div className="glass-panel" style={{ textAlign: 'center', minWidth: '300px' }}>
                <Activity
                    size={64}
                    color="var(--color-accent-cyan)"
                    className="pulse-active"
                    style={{ borderRadius: '50%', marginBottom: '1rem' }}
                />
                <h1 className="animate-fade-in" style={{ background: 'linear-gradient(90deg, var(--color-accent-cyan), var(--color-accent-purple))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                    Equilibrium
                </h1>
                <p className="animate-fade-in" style={{ color: 'var(--color-text-secondary)', animationDelay: '0.3s', animationFillMode: 'both' }}>
                    Finding your digital balance
                </p>
            </div>
        </div>
    );
}

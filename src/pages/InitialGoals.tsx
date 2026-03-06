import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { Target } from 'lucide-react';

export default function InitialGoals() {
    const navigate = useNavigate();
    const [dailyLimit, setDailyLimit] = useState(120);
    const [motivation, setMotivation] = useState('');

    const handleComplete = () => {
        localStorage.setItem('dopamine_limit', dailyLimit.toString());
        localStorage.setItem('dopamine_motivation', motivation);
        navigate('/dashboard');
    };

    return (
        <div className="centered-view animate-fade-in" style={{ alignItems: 'flex-start', paddingTop: '4rem' }}>
            <div className="glass-panel" style={{ width: '100%', maxWidth: '500px' }}>
                <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
                    <Target size={48} color="var(--color-accent-purple)" style={{ marginBottom: '1rem' }} />
                    <h2 style={{ marginBottom: '0.5rem' }}>Set Your Target</h2>
                    <p style={{ color: 'var(--color-text-secondary)' }}>
                        Define what success looks like for you today.
                    </p>
                </div>

                <div className="input-group" style={{ marginBottom: '3rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
                        <label className="input-label" style={{ fontSize: '1rem', color: 'var(--color-text-primary)' }}>
                            Daily Distraction Limit
                        </label>
                        <span style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--color-accent-cyan)' }}>
                            {Math.floor(dailyLimit / 60)}h {dailyLimit % 60}m
                        </span>
                    </div>

                    <input
                        type="range"
                        min="15"
                        max="300"
                        step="15"
                        value={dailyLimit}
                        onChange={(e) => setDailyLimit(Number(e.target.value))}
                        style={{
                            width: '100%',
                            accentColor: 'var(--color-accent-cyan)',
                            cursor: 'pointer'
                        }}
                    />
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '0.5rem', fontSize: '0.75rem', color: 'var(--color-text-secondary)' }}>
                        <span>Stricter</span>
                        <span>More Lenient</span>
                    </div>
                </div>

                <div className="input-group" style={{ marginBottom: '2rem' }}>
                    <label className="input-label" style={{ marginBottom: '0.5rem' }}>My Motivation (Optional)</label>
                    <textarea
                        className="glass-input"
                        placeholder="e.g., I want to focus on learning to code instead of doom-scrolling..."
                        rows={3}
                        value={motivation}
                        onChange={(e) => setMotivation(e.target.value)}
                    ></textarea>
                </div>

                <button className="btn btn-primary" style={{ width: '100%' }} onClick={handleComplete}>
                    Enter Dashboard
                </button>
            </div>
        </div>
    );
}

import { useNavigate } from 'react-router-dom';
import { BrainCircuit, Gamepad2, Headphones, Activity } from 'lucide-react';
import { useState } from 'react';

export default function Preferences() {
    const navigate = useNavigate();
    const [selectedIntervention, setSelectedIntervention] = useState<string | null>(null);

    const handleNext = () => {
        if (selectedIntervention) {
            localStorage.setItem('preferred_intervention', selectedIntervention);
        }
        navigate('/goals/initial');
    };

    return (
        <div className="centered-view animate-fade-in" style={{ alignItems: 'flex-start', paddingTop: '4rem' }}>
            <div className="glass-panel" style={{ width: '100%', maxWidth: '600px' }}>
                <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
                    <h2 style={{ marginBottom: '0.5rem' }}>Personalize Your Balance</h2>
                    <p style={{ color: 'var(--color-text-secondary)' }}>
                        Tell us how you'd like to break your scrolling habits.
                    </p>
                </div>

                <div className="input-group" style={{ marginBottom: '2rem' }}>
                    <label className="input-label" style={{ marginBottom: '1rem', fontSize: '1rem', color: 'var(--color-text-primary)' }}>
                        1. What are your common triggers?
                    </label>
                    <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                        {['Social Media', 'Games', 'News', 'Short Videos'].map(trigger => (
                            <button key={trigger} className="btn btn-secondary" style={{ padding: '0.5rem 1rem', fontSize: '0.875rem' }}>
                                {trigger}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="input-group" style={{ marginBottom: '2rem' }}>
                    <label className="input-label" style={{ marginBottom: '1rem', fontSize: '1rem', color: 'var(--color-text-primary)' }}>
                        2. Choose your preferred pattern interrupt
                    </label>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                        <div
                            className={`glass-panel ${selectedIntervention === 'puzzle' ? 'active-selection' : ''}`}
                            style={{
                                padding: '1.5rem', cursor: 'pointer', textAlign: 'center',
                                border: selectedIntervention === 'puzzle' ? '1px solid var(--color-accent-cyan)' : ''
                            }}
                            onClick={() => setSelectedIntervention('puzzle')}
                        >
                            <BrainCircuit size={32} color={selectedIntervention === 'puzzle' ? "var(--color-accent-cyan)" : "var(--color-text-secondary)"} style={{ marginBottom: '1rem' }} />
                            <h4 style={{ margin: 0 }}>Logic Puzzle</h4>
                            <p style={{ fontSize: '0.75rem', color: 'var(--color-text-secondary)', marginTop: '0.5rem' }}>Cognitive shift</p>
                        </div>
                        <div
                            className={`glass-panel ${selectedIntervention === 'chess' ? 'active-selection' : ''}`}
                            style={{
                                padding: '1.5rem', cursor: 'pointer', textAlign: 'center',
                                border: selectedIntervention === 'chess' ? '1px solid var(--color-accent-cyan)' : ''
                            }}
                            onClick={() => setSelectedIntervention('chess')}
                        >
                            <Gamepad2 size={32} color={selectedIntervention === 'chess' ? "var(--color-accent-cyan)" : "var(--color-text-secondary)"} style={{ marginBottom: '1rem' }} />
                            <h4 style={{ margin: 0 }}>Chess Tactics</h4>
                            <p style={{ fontSize: '0.75rem', color: 'var(--color-text-secondary)', marginTop: '0.5rem' }}>Strategic focus</p>
                        </div>
                        <div
                            className={`glass-panel ${selectedIntervention === 'music' ? 'active-selection' : ''}`}
                            style={{
                                padding: '1.5rem', cursor: 'pointer', textAlign: 'center', gridColumn: '1 / -1',
                                border: selectedIntervention === 'music' ? '1px solid var(--color-accent-cyan)' : ''
                            }}
                            onClick={() => setSelectedIntervention('music')}
                        >
                            <Headphones size={32} color={selectedIntervention === 'music' ? "var(--color-accent-cyan)" : "var(--color-text-secondary)"} style={{ marginBottom: '1rem' }} />
                            <h4 style={{ margin: 0 }}>Calm Music</h4>
                            <p style={{ fontSize: '0.75rem', color: 'var(--color-text-secondary)', marginTop: '0.5rem' }}>Stress relief & breathe</p>
                        </div>
                    </div>
                </div>

                <div style={{ padding: '1rem', background: 'rgba(102, 252, 241, 0.05)', borderRadius: 'var(--radius-sm)', borderLeft: '4px solid var(--color-accent-cyan)', marginBottom: '2rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem' }}>
                        <Activity size={20} color="var(--color-accent-cyan)" />
                        <span style={{ fontWeight: 600, color: 'var(--color-accent-cyan)' }}>Mandatory Health Feature</span>
                    </div>
                    <p style={{ fontSize: '0.875rem', color: 'var(--color-text-secondary)', margin: 0, lineHeight: 1.5 }}>
                        To protect your vision, the <strong>Eye Strain Detector & Exercise</strong> module is active by default. It will occasionally override your preference if extended screen time is detected.
                    </p>
                </div>

                <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                    <button className="btn btn-primary" onClick={handleNext} disabled={!selectedIntervention}>
                        Continue
                    </button>
                </div>
            </div>
        </div>
    );
}

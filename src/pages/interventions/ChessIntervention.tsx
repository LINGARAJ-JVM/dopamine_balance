import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Brain, CheckCircle2, AlertCircle, ChevronRight, Trophy } from 'lucide-react';

export default function ChessIntervention() {
    const navigate = useNavigate();
    const [solved, setSolved] = useState(false);
    const [error, setError] = useState(false);
    const [selectedMove, setSelectedMove] = useState<string | null>(null);

    const moves = [
        { id: 'Qxh7#', label: 'Qxh7# (Checkmate)', correct: true },
        { id: 'Nf6+', label: 'Nf6+ (Check)', correct: false },
        { id: 'Bxb7', label: 'Bxb7 (Capture)', correct: false },
        { id: 'Rd1', label: 'Rd1 (Development)', correct: false }
    ];

    const handleSelect = (move: typeof moves[0]) => {
        setSelectedMove(move.id);
        if (move.correct) {
            setSolved(true);
            setError(false);
        } else {
            setError(true);
            setSolved(false);
        }
    };

    const handleFinish = () => {
        navigate('/dashboard');
    };

    return (
        <div className="centered-view animate-fade-in" style={{ background: 'radial-gradient(circle at center, #1b1e2e 0%, #0b0c10 100%)' }}>
            <div className="glass-panel" style={{ width: '100%', maxWidth: '500px', textAlign: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1rem', marginBottom: '2rem' }}>
                    <div style={{ padding: '0.75rem', background: 'rgba(189, 0, 255, 0.1)', borderRadius: '12px' }}>
                        <Brain size={32} color="var(--color-accent-purple)" />
                    </div>
                    <h2 style={{ margin: 0 }}>Cognitive Shift: Chess</h2>
                </div>

                <div style={{ marginBottom: '2rem', position: 'relative', background: '#2c3e50', padding: '10px', borderRadius: '8px', boxShadow: '0 10px 30px rgba(0,0,0,0.5)' }}>
                    <p style={{ fontSize: '0.9rem', color: 'rgba(255,255,255,0.7)', marginBottom: '10px' }}>White to move. Find the final blow.</p>
                    {/* Visual representation of a chess board / puzzle */}
                    <div style={{ width: '100%', aspectRatio: '1', background: 'url("https://images.unsplash.com/photo-1529699211952-734e80c4d42b?auto=format&fit=crop&q=80&w=400") center/cover', borderRadius: '4px', position: 'relative' }}>
                        <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.2)' }}></div>
                        <div style={{ position: 'absolute', top: '20%', left: '25%', width: '150px', background: 'rgba(102,252,241,0.2)', border: '2px dashed var(--color-accent-cyan)', padding: '5px', color: '#fff', fontSize: '0.7rem' }}>
                            CRITICAL_SECTION
                        </div>
                    </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: '0.75rem', marginBottom: '2rem' }}>
                    {moves.map((move) => (
                        <button
                            key={move.id}
                            onClick={() => handleSelect(move)}
                            className="btn btn-secondary"
                            style={{
                                textAlign: 'left',
                                display: 'flex',
                                justifyContent: 'space-between',
                                alignItems: 'center',
                                borderColor: selectedMove === move.id ? (move.correct ? 'var(--color-accent-success)' : 'var(--color-accent-danger)') : '',
                                opacity: solved && !move.correct ? 0.5 : 1
                            }}
                            disabled={solved}
                        >
                            <span>{move.label}</span>
                            {selectedMove === move.id && (
                                move.correct ? <CheckCircle2 size={18} color="var(--color-accent-success)" /> : <AlertCircle size={18} color="var(--color-accent-danger)" />
                            )}
                        </button>
                    ))}
                </div>

                {error && (
                    <p className="animate-shake" style={{ color: 'var(--color-accent-danger)', fontSize: '0.9rem', marginTop: '-1rem', marginBottom: '1.5rem' }}>
                        Inaccurate move. The position requires a higher degree of calculation.
                    </p>
                )}

                {solved && (
                    <div className="animate-fade-in" style={{ padding: '1.5rem', background: 'rgba(56, 176, 0, 0.05)', borderRadius: '12px', border: '1px solid rgba(56, 176, 0, 0.2)', marginBottom: '2rem' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem', color: 'var(--color-accent-success)' }}>
                            <Trophy size={20} />
                            <span style={{ fontWeight: 700 }}>TACTIC_VERIFIED</span>
                        </div>
                        <p style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)', margin: 0 }}>
                            Dopamine baseline stabilized. Your cognitive focus has been successfully redirected.
                        </p>
                    </div>
                )}

                <button
                    className={`btn ${solved ? 'btn-primary' : 'btn-secondary'}`}
                    onClick={solved ? handleFinish : undefined}
                    disabled={!solved}
                    style={{ width: '100%' }}
                >
                    {solved ? 'Return to Objectives' : 'Analyze Position...'}
                    {solved && <ChevronRight size={18} style={{ marginLeft: '0.5rem' }} />}
                </button>
            </div>
        </div>
    );
}

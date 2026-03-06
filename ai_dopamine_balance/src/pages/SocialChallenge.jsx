import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Card from '../components/Card';
import Button from '../components/Button';
import { Users, Trophy, CheckCircle2, ArrowLeft } from 'lucide-react';

const SocialChallenge = () => {
    const navigate = useNavigate();
    const [phase, setPhase] = useState('INVITE'); // INVITE, ROOM, RESULT

    return (
        <div style={{ minHeight: '100vh', background: 'var(--bg-main)', display: 'flex', flexDirection: 'column', position: 'relative' }}>

            {/* Dev phase switcher */}
            <div style={{ position: 'absolute', top: 10, left: 10, display: 'flex', gap: '8px', zIndex: 50 }}>
                {['INVITE', 'ROOM', 'RESULT'].map(p => (
                    <button key={p} onClick={() => setPhase(p)} style={{ padding: '4px 10px', fontSize: '10px', background: phase === p ? 'var(--primary)' : '#ccc', color: phase === p ? 'white' : 'black', borderRadius: '6px', border: 'none', cursor: 'pointer', fontWeight: '700' }}>{p}</button>
                ))}
            </div>

            {phase === 'INVITE' && (
                <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '24px' }}>
                    <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(circle at top, var(--primary-light) 0%, transparent 60%)', opacity: 0.12 }} />
                    <Card style={{ zIndex: 10, width: '100%', maxWidth: '400px', borderLeft: '4px solid var(--primary)', padding: '28px', boxShadow: 'var(--shadow-xl)' }}>
                        <div style={{ display: 'flex', gap: '16px', alignItems: 'flex-start', marginBottom: '24px' }}>
                            <div style={{ width: '52px', height: '52px', borderRadius: '16px', background: 'var(--primary-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                                <Users color="var(--primary)" size={24} />
                            </div>
                            <div>
                                <h3 style={{ margin: '0 0 6px', fontWeight: '800', color: 'var(--text-main)', fontSize: '18px' }}>Challenge Invitation</h3>
                                <p style={{ margin: 0, fontSize: '14px', color: 'var(--text-light)', fontWeight: '500' }}>
                                    Your friend <strong style={{ color: 'var(--text-main)' }}>Riya</strong> is also taking a break! Challenge them to a puzzle?
                                </p>
                            </div>
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                            <Button variant="primary" fullWidth onClick={() => setPhase('ROOM')}>Accept Challenge</Button>
                            <button onClick={() => navigate('/dashboard')} style={{ background: 'transparent', border: 'none', color: 'var(--text-light)', fontSize: '14px', cursor: 'pointer', fontWeight: '600' }}>No thanks</button>
                        </div>
                    </Card>
                </div>
            )}

            {phase === 'ROOM' && (
                <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
                    <div style={{ background: 'linear-gradient(135deg, var(--primary) 0%, var(--primary-light) 100%)', padding: '32px 20px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', color: '#FFF' }}>
                        {[{ label: 'You', img: 'arjun' }, null, { label: 'Riya', img: 'riya' }].map((p, i) => p
                            ? <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
                                <div style={{ width: '56px', height: '56px', borderRadius: '50%', border: '2px solid rgba(255,255,255,0.8)', backgroundImage: `url(https://i.pravatar.cc/100?u=${p.img})`, backgroundSize: 'cover' }} />
                                <span style={{ fontWeight: '600', fontSize: '14px' }}>{p.label}</span>
                            </div>
                            : <div key={i} style={{ fontWeight: '800', fontSize: '32px', fontStyle: 'italic' }}>VS</div>
                        )}
                    </div>

                    <main style={{ padding: '28px 20px', display: 'flex', flexDirection: 'column', alignItems: 'center', flex: 1, gap: '28px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%', maxWidth: '360px' }}>
                            <span style={{ background: 'var(--primary-light)', color: 'var(--primary)', padding: '6px 14px', borderRadius: 'var(--radius-pill)', fontSize: '13px', fontWeight: '700' }}>
                                Riya is thinking…
                            </span>
                            <span style={{ fontWeight: '800', color: 'var(--primary)', fontSize: '20px' }}>⏱ 60s</span>
                        </div>

                        {/* Mini puzzle grid */}
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '8px', width: '100%', maxWidth: '280px' }}>
                            {['🔴', '🔵', '🔴', '🔵', '🔴', '🔵', '🔴', '🔵', '?'].map((cell, i) => (
                                <div key={i} style={{ aspectRatio: '1', background: cell === '?' ? 'var(--bg-main)' : 'var(--bg-card)', border: cell === '?' ? '2px dashed var(--primary)' : '1px solid var(--border)', borderRadius: '14px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '22px' }}>{cell}</div>
                            ))}
                        </div>

                        <Button variant="primary" size="large" fullWidth style={{ maxWidth: '320px' }} onClick={() => setPhase('RESULT')}>
                            Solve Faster!
                        </Button>
                    </main>
                </div>
            )}

            {phase === 'RESULT' && (
                <div style={{ flex: 1, display: 'flex', flexDirection: 'column', padding: '24px', alignItems: 'center', justifyContent: 'center', gap: '24px' }}>
                    <Card style={{ width: '100%', maxWidth: '400px', border: 'none', background: 'linear-gradient(135deg, var(--primary) 0%, var(--success) 100%)', color: '#FFF', textAlign: 'center', padding: '40px 24px', position: 'relative', overflow: 'hidden' }}>
                        <div style={{ position: 'absolute', top: '-50%', left: '-50%', width: '200%', height: '200%', background: 'linear-gradient(to right, transparent, rgba(255,255,255,0.15), transparent)', transform: 'rotate(45deg)', animation: 'shimmer 3s infinite linear' }} />
                        <div style={{ fontSize: '60px', marginBottom: '16px', position: 'relative', zIndex: 1 }}>🏆</div>
                        <h2 style={{ fontWeight: '800', fontSize: '32px', margin: '0 0 12px', position: 'relative', zIndex: 1 }}>You Won!</h2>
                        <div style={{ display: 'inline-block', background: 'rgba(255,255,255,0.2)', padding: '8px 20px', borderRadius: 'var(--radius-pill)', fontWeight: '800', fontSize: '14px', marginBottom: '16px', position: 'relative', zIndex: 1 }}>
                            +20 bonus wellness XP each!
                        </div>
                        <p style={{ margin: 0, fontSize: '14px', fontWeight: '500', opacity: 0.9, position: 'relative', zIndex: 1 }}>
                            You both took a healthy break together. 💙
                        </p>
                    </Card>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', width: '100%', maxWidth: '400px' }}>
                        <Button variant="primary" fullWidth size="large"
                            onClick={() => navigate('/completion', { state: { activity: 'Social Challenge', duration: 90, score: '🏆 Victory' } })}>
                            <CheckCircle2 size={18} style={{ marginRight: '8px' }} />
                            Complete Session
                        </Button>
                        <Button variant="secondary" fullWidth onClick={() => navigate('/dashboard')}>
                            <ArrowLeft size={16} style={{ marginRight: '8px' }} />
                            Back to Dashboard
                        </Button>
                    </div>
                </div>
            )}

            <style>{`
                @keyframes shimmer { 0% { transform: translateX(-100%) rotate(45deg); } 100% { transform: translateX(100%) rotate(45deg); } }
            `}</style>
        </div>
    );
};

export default SocialChallenge;

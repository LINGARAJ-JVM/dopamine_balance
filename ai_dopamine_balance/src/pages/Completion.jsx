import React, { useEffect, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import Card from '../components/Card';
import Button from '../components/Button';
import ProgressBar from '../components/ProgressBar';
import { Target, BarChart2, ArrowLeft, Trophy, Sparkles, TrendingDown, Clock, Star } from 'lucide-react';
import { useThreshold } from '../ThresholdContext';
import AuthService from '../services/AuthService';

const LEVEL_NAMES = ['Wanderer', 'Seeker', 'Focused', 'Mindful', 'Centered', 'Zen Master'];

const CompletionScreen = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const { clearBreach } = useThreshold();
    const [xp, setXP] = useState(null);

    // Session data passed from each activity via navigate('/completion', { state: ... })
    const sessionData = location.state || {};
    const activityName = sessionData.activity || 'Therapeutic Session';
    const durationSec = sessionData.duration || 60;
    const sessionScore = sessionData.score || '—';
    const xpEarned = Math.min(30, 10 + Math.round(durationSec / 30));

    const fmt = (s) => {
        const m = Math.floor(s / 60), sec = s % 60;
        return m > 0 ? `${m}m ${sec}s` : `${sec}s`;
    };

    useEffect(() => {
        clearBreach();
        const result = AuthService.addXP(xpEarned);
        setXP(result);
    }, [clearBreach, xpEarned]);

    if (!xp) return null;

    const xpInLevel = xp.total % 100;
    const levelName = LEVEL_NAMES[Math.min(xp.level - 1, LEVEL_NAMES.length - 1)];

    return (
        <div style={{ minHeight: '100vh', backgroundColor: 'var(--bg-main)', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '32px 24px', position: 'relative', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', top: '10%', left: '10%', width: '300px', height: '300px', background: 'var(--success-light)', filter: 'blur(100px)', opacity: 0.2, borderRadius: '50%', zIndex: 0 }} />
            <div style={{ position: 'absolute', bottom: '10%', right: '10%', width: '300px', height: '300px', background: 'var(--primary-light)', filter: 'blur(100px)', opacity: 0.15, borderRadius: '50%', zIndex: 0 }} />

            <div style={{ maxWidth: '480px', margin: '0 auto', width: '100%', position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column', gap: '28px' }}>

                {/* Header */}
                <div style={{ textAlign: 'center' }}>
                    <div style={{ position: 'relative', width: '96px', height: '96px', margin: '0 auto 24px' }}>
                        <div className="flex-center" style={{ width: '100%', height: '100%', borderRadius: '32px', background: 'var(--success-light)', color: 'var(--success)', boxShadow: '0 15px 30px hsla(155, 55%, 45%, 0.2)', animation: 'float 3s infinite ease-in-out' }}>
                            <Trophy size={48} />
                        </div>
                        <div style={{ position: 'absolute', top: '-10px', right: '-10px', color: 'var(--primary)', animation: 'pulse 2s infinite' }}>
                            <Sparkles size={28} />
                        </div>
                    </div>
                    <h2 style={{ fontSize: '30px', fontWeight: '800', color: 'var(--text-main)', margin: '0 0 8px' }}>Excellent Reset</h2>
                    <p style={{ fontSize: '15px', color: 'var(--text-light)', fontWeight: '500', lineHeight: '1.6', margin: 0 }}>
                        {activityName} complete. Neural baseline recalibrated.
                    </p>
                </div>

                {/* XP Reward Card */}
                <Card style={{ padding: '28px', background: 'linear-gradient(135deg, var(--primary), var(--primary-light))', color: 'white', position: 'relative', overflow: 'hidden', boxShadow: '0 20px 40px hsla(var(--primary-h), var(--primary-s), var(--primary-l), 0.3)' }}>
                    <div style={{ position: 'absolute', top: '-20px', right: '-20px', opacity: 0.1 }}><Star size={100} /></div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '14px', marginBottom: '16px' }}>
                        <div className="flex-center" style={{ width: '40px', height: '40px', borderRadius: '12px', background: 'rgba(255,255,255,0.2)' }}>
                            <Sparkles size={20} />
                        </div>
                        <span style={{ fontSize: '18px', fontWeight: '800' }}>+{xpEarned} Wellness XP</span>
                    </div>
                    <div style={{ marginBottom: '8px' }}>
                        <ProgressBar progress={xpInLevel} height="10px" />
                    </div>
                    <div className="flex-between">
                        <span style={{ fontSize: '13px', fontWeight: '700', opacity: 0.9 }}>Level {xp.level} • {levelName}</span>
                        <span style={{ fontSize: '13px', fontWeight: '800' }}>{xpInLevel}/100 XP</span>
                    </div>
                </Card>

                {/* Session Audit */}
                <Card style={{ padding: '0', overflow: 'hidden', border: '1px solid var(--border)' }}>
                    <div style={{ borderBottom: '1px solid var(--border)', padding: '20px 24px' }}>
                        <h4 style={{ fontSize: '13px', fontWeight: '800', color: 'var(--text-main)', textTransform: 'uppercase', letterSpacing: '1px', margin: 0 }}>Session Audit</h4>
                    </div>
                    <div style={{ padding: '8px 0' }}>
                        {[
                            { label: 'Activity', val: activityName },
                            { label: 'Time Elapsed', val: fmt(durationSec), icon: <Clock size={14} color="var(--text-ghost)" /> },
                            { label: 'Result / Score', val: sessionScore, color: 'var(--success)' },
                            { label: 'Strain Change', val: '–18%', icon: <TrendingDown size={14} color="var(--success)" />, color: 'var(--success)' },
                            { label: 'Total Sessions', val: `#${xp.sessions}` },
                        ].map((item, idx, arr) => (
                            <div key={idx} className="flex-between" style={{ padding: '14px 24px', borderBottom: idx === arr.length - 1 ? 'none' : '1px solid var(--border)' }}>
                                <span style={{ fontSize: '14px', fontWeight: '600', color: 'var(--text-light)' }}>{item.label}</span>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                                    {item.icon}
                                    <span style={{ fontSize: '14px', fontWeight: '800', color: item.color || 'var(--text-main)' }}>{item.val}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </Card>

                {/* Actions */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginTop: '4px' }}>
                    <Button variant="primary" fullWidth size="large" onClick={() => navigate('/goals')}>
                        <Target size={20} style={{ marginRight: '8px' }} />
                        Enter Focus Session
                    </Button>
                    <Button variant="secondary" fullWidth size="large" onClick={() => navigate('/dashboard')}>
                        <BarChart2 size={20} style={{ marginRight: '8px' }} />
                        Return to Dashboard
                    </Button>
                    <button className="flex-center"
                        style={{ background: 'transparent', border: 'none', color: 'var(--text-light)', fontSize: '14px', fontWeight: '700', gap: '8px', cursor: 'pointer', padding: '12px' }}
                        onClick={() => navigate(-1)}>
                        <ArrowLeft size={16} />
                        Return to Previous Activity
                    </button>
                </div>
            </div>

            <style>{`
                @keyframes float { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-10px); } }
                @keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.5; } }
            `}</style>
        </div>
    );
};

export default CompletionScreen;

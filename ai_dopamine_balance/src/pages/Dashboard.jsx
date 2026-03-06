import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import TopNav from '../components/TopNav';
import BottomNav from '../components/BottomNav';
import Card from '../components/Card';
import Button from '../components/Button';
import ProgressBar from '../components/ProgressBar';
import { useThreshold } from '../ThresholdContext';
import addictionManager from '../services/AddictionManager';
import {
    Zap, Brain, Target, TrendingUp, Clock, Shield,
    Sparkles, ChevronRight, Compass, Lock, Unlock,
    Eye, Music, Puzzle, Wind, AlertTriangle, CheckCircle2
} from 'lucide-react';

const ACTIVITY_CARDS = [
    { key: 'eye', label: 'Eye Relief', emoji: '👁️', path: '/activity/eye', desc: 'Ocular calibration' },
    { key: 'puzzle', label: 'Cognitive Shift', emoji: '🧩', path: '/activity/puzzle', desc: 'Spatial reasoning' },
    { key: 'music', label: 'Alpha Waves', emoji: '🎵', path: '/activity/music', desc: 'Neural audio' },
    { key: 'chess', label: 'Chess', emoji: '♟️', path: '/activity/chess', desc: 'Strategic thinking' },
    { key: 'breathing', label: 'Vagus Reset', emoji: '🌬️', path: '/activity/breathing', desc: 'Breathwork' },
];

const Dashboard = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const { score, hasBreached, breachedApp } = useThreshold();
    const [appUsage, setAppUsage] = useState([]);
    const [lockedBanner, setLockedBanner] = useState(false);

    // Show toast if redirected here from ThresholdGate
    useEffect(() => {
        if (location.state?.locked) {
            setLockedBanner(true);
            const t = setTimeout(() => setLockedBanner(false), 3500);
            return () => clearTimeout(t);
        }
    }, [location.state]);

    // Refresh per-app usage data every 30s
    useEffect(() => {
        const refresh = () => setAppUsage(addictionManager.getAppUsageStatus());
        refresh();
        const id = setInterval(refresh, 30000);
        return () => clearInterval(id);
    }, []);

    const threshold = addictionManager.addictionThreshold;
    const scorePercent = Math.min(100, (score / threshold) * 100);

    // Determine ring colour based on score severity
    const ringColor = score >= threshold
        ? 'var(--danger)'
        : score >= threshold * 0.6
            ? 'var(--warning)'
            : 'var(--success)';

    const vitals = [
        { label: 'Screen Time', value: appUsage.reduce((a, b) => a + b.used, 0) + 'm', icon: Clock, color: 'var(--primary)' },
        { label: 'Mindful Sessions', value: '4', icon: Brain, color: 'var(--success)' },
        { label: 'Goal Progress', value: '60%', icon: Target, color: 'var(--warning)' }
    ];

    return (
        <div style={{ minHeight: '100vh', background: 'var(--zen-bg)', paddingBottom: '160px' }}>
            <TopNav title="DopaBal Zen Hub" />

            {/* Lock Banner Toast */}
            {lockedBanner && (
                <div style={{
                    position: 'fixed', top: '72px', left: '50%', transform: 'translateX(-50%)',
                    background: 'var(--text-main)', color: 'white', padding: '12px 24px',
                    borderRadius: 'var(--radius-pill)', fontSize: '13px', fontWeight: '700',
                    display: 'flex', alignItems: 'center', gap: '10px', zIndex: 99,
                    boxShadow: '0 8px 32px rgba(0,0,0,0.2)', whiteSpace: 'nowrap',
                    animation: 'slideDown 0.3s ease-out'
                }}>
                    <Lock size={16} color="var(--danger)" />
                    Activities unlock at the threshold — keep building focus
                </div>
            )}

            <main style={{ padding: '24px', maxWidth: '600px', margin: '0 auto', animation: 'fadeIn 0.8s ease-out', paddingBottom: '60px' }}>

                {/* ── Addiction Score Ring ── */}
                <section style={{ textAlign: 'center', padding: '32px 0 48px' }}>
                    <div style={{ position: 'relative', display: 'inline-block', marginBottom: '28px' }}>
                        {/* Orbiting ring */}
                        <div style={{
                            position: 'absolute', top: '-20px', left: '-20px', right: '-20px', bottom: '-20px',
                            border: `1px solid ${ringColor}30`, borderRadius: '50%', animation: 'spin 20s linear infinite'
                        }} />

                        <div className="flex-center" style={{
                            width: '180px', height: '180px', background: 'white', borderRadius: '50%',
                            boxShadow: `0 0 0 4px ${ringColor}20, 0 20px 60px ${ringColor}25`,
                            position: 'relative', zIndex: 1,
                            border: `3px solid ${ringColor}`, flexDirection: 'column',
                            transition: 'all 0.5s ease'
                        }}>
                            <span style={{ fontSize: '11px', fontWeight: '800', color: 'var(--text-ghost)', textTransform: 'uppercase', letterSpacing: '2px', marginBottom: '6px' }}>
                                {hasBreached ? 'Threshold Breached' : 'Addiction Score'}
                            </span>
                            <span style={{ fontSize: '52px', fontWeight: '800', color: ringColor, letterSpacing: '-2px', transition: 'color 0.5s' }}>
                                {score}
                            </span>
                            <span style={{ fontSize: '12px', fontWeight: '700', color: ringColor, marginTop: '2px' }}>
                                / {threshold}
                            </span>
                        </div>
                    </div>

                    <h1 className="zen-title" style={{ marginBottom: '8px' }}>
                        {hasBreached ? '⚡ Intervention Active' : 'Quiet Your Mind.'}
                    </h1>
                    <p className="zen-text" style={{ maxWidth: '300px', margin: '0 auto 8px' }}>
                        {hasBreached
                            ? `Limit reached${breachedApp ? ` on ${breachedApp}` : ''}. Therapeutic tools are now unlocked.`
                            : `Score ${score}/${threshold} — Activities unlock at intervention threshold.`}
                    </p>

                    {/* Score progress bar toward threshold */}
                    <div style={{ maxWidth: '260px', margin: '0 auto 28px' }}>
                        <ProgressBar progress={scorePercent} height="6px" />
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '6px' }}>
                            <span style={{ fontSize: '11px', color: 'var(--text-ghost)', fontWeight: '700' }}>0</span>
                            <span style={{ fontSize: '11px', color: ringColor, fontWeight: '800' }}>
                                {hasBreached ? '🔓 UNLOCKED' : `${Math.round(scorePercent)}% to threshold`}
                            </span>
                            <span style={{ fontSize: '11px', color: 'var(--text-ghost)', fontWeight: '700' }}>{threshold}</span>
                        </div>
                    </div>

                    {hasBreached ? (
                        <Button variant="primary" size="large"
                            style={{ borderRadius: 'var(--radius-pill)', padding: '14px 40px', background: 'var(--danger)', boxShadow: '0 8px 24px var(--danger)30' }}
                            onClick={() => navigate('/overlay')}>
                            <AlertTriangle size={18} style={{ marginRight: '8px' }} />
                            Begin Neural Reset
                        </Button>
                    ) : (
                        <Button variant="primary" size="large"
                            style={{ borderRadius: 'var(--radius-pill)', padding: '14px 40px', boxShadow: 'var(--shadow-focus)' }}>
                            <Compass size={20} style={{ marginRight: '10px' }} />
                            Enter Session
                        </Button>
                    )}
                </section>

                {/* ── Core Vitals ── */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '16px', marginBottom: '32px' }}>
                    {vitals.map((vital, idx) => (
                        <div key={idx} className="glass-extreme" style={{
                            padding: '16px', borderRadius: '24px', textAlign: 'center',
                            display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px'
                        }}>
                            <div style={{ color: vital.color, marginBottom: '4px' }}>
                                <vital.icon size={20} />
                            </div>
                            <span style={{ fontSize: '14px', fontWeight: '800', color: 'var(--text-main)' }}>{vital.value}</span>
                            <span style={{ fontSize: '10px', fontWeight: '700', color: 'var(--text-ghost)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>{vital.label}</span>
                        </div>
                    ))}
                </div>

                {/* ── Per-App Usage Progress ── */}
                {appUsage.length > 0 && (
                    <Card className="zen-card" style={{ padding: '24px', marginBottom: '24px', border: 'none' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px' }}>
                            <Shield size={18} color="var(--primary)" />
                            <h3 style={{ fontSize: '16px', fontWeight: '800', color: 'var(--text-main)', margin: 0 }}>App Usage Limits</h3>
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                            {appUsage.map(({ app, used, limit, percent }) => (
                                <div key={app}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                                        <span style={{ fontSize: '13px', fontWeight: '700', color: 'var(--text-main)' }}>{app}</span>
                                        <span style={{
                                            fontSize: '12px', fontWeight: '800',
                                            color: percent >= 100 ? 'var(--danger)' : percent >= 70 ? 'var(--warning)' : 'var(--text-ghost)'
                                        }}>
                                            {used}m / {limit}m
                                        </span>
                                    </div>
                                    <ProgressBar
                                        progress={percent}
                                        height="6px"
                                    />
                                </div>
                            ))}
                        </div>
                    </Card>
                )}

                {/* ── Activities Panel (Locked / Unlocked) ── */}
                <div style={{ marginBottom: '24px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                            {hasBreached
                                ? <CheckCircle2 size={18} color="var(--success)" />
                                : <Lock size={18} color="var(--text-light)" />}
                            <h3 style={{ fontSize: '16px', fontWeight: '800', color: 'var(--text-main)', margin: 0 }}>
                                Therapeutic Activities
                            </h3>
                        </div>
                        <span style={{
                            fontSize: '11px', fontWeight: '800', textTransform: 'uppercase', letterSpacing: '1px',
                            padding: '5px 12px', borderRadius: 'var(--radius-pill)', background: hasBreached ? 'var(--success-light)' : 'var(--bg-card)',
                            color: hasBreached ? 'var(--success)' : 'var(--text-light)', border: '1px solid var(--border)'
                        }}>
                            {hasBreached ? '✓ Unlocked' : '🔒 Locked'}
                        </span>
                    </div>

                    {!hasBreached && (
                        <div style={{
                            background: 'var(--bg-card)', border: '1px dashed var(--border)',
                            borderRadius: '20px', padding: '20px', textAlign: 'center', marginBottom: '16px'
                        }}>
                            <Lock size={28} color="var(--text-ghost)" style={{ marginBottom: '10px' }} />
                            <p style={{ fontSize: '13px', color: 'var(--text-ghost)', fontWeight: '600', margin: 0 }}>
                                Therapeutic tools activate automatically when your addiction score reaches <strong style={{ color: 'var(--text-main)' }}>{threshold}</strong>.
                                Continue using monitored apps to reach the intervention point.
                            </p>
                        </div>
                    )}

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                        {ACTIVITY_CARDS.map(({ key, label, emoji, path, desc }) => (
                            <div
                                key={key}
                                onClick={() => hasBreached && navigate(path)}
                                style={{
                                    background: hasBreached ? 'var(--bg-card)' : 'var(--bg-main)',
                                    border: `1px solid ${hasBreached ? 'var(--border)' : 'var(--border)'}`,
                                    borderRadius: '20px', padding: '20px',
                                    display: 'flex', flexDirection: 'column', gap: '8px',
                                    cursor: hasBreached ? 'pointer' : 'not-allowed',
                                    opacity: hasBreached ? 1 : 0.5,
                                    transition: 'all 0.2s ease',
                                    position: 'relative', overflow: 'hidden'
                                }}
                            >
                                {!hasBreached && (
                                    <div style={{
                                        position: 'absolute', top: '10px', right: '10px',
                                        background: 'var(--bg-main)', borderRadius: '8px', padding: '4px'
                                    }}>
                                        <Lock size={12} color="var(--text-ghost)" />
                                    </div>
                                )}
                                <span style={{ fontSize: '28px' }}>{emoji}</span>
                                <span style={{ fontSize: '13px', fontWeight: '800', color: 'var(--text-main)' }}>{label}</span>
                                <span style={{ fontSize: '11px', color: 'var(--text-ghost)', fontWeight: '600' }}>{desc}</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* ── Active Intention Card ── */}
                <Card className="zen-card" style={{ padding: '32px', marginBottom: '24px', border: 'none' }}>
                    <div className="flex-between" style={{ marginBottom: '24px' }}>
                        <div>
                            <h3 style={{ fontSize: '18px', fontWeight: '800', color: 'var(--text-main)', marginBottom: '4px' }}>Active Intention</h3>
                            <p style={{ fontSize: '13px', color: 'var(--text-ghost)', fontWeight: '600' }}>Finish UI Design Phase</p>
                        </div>
                        <div style={{ background: 'var(--primary-light)', color: 'var(--primary)', padding: '8px 16px', borderRadius: 'var(--radius-pill)', fontSize: '12px', fontWeight: '800' }}>
                            60% Done
                        </div>
                    </div>
                    <ProgressBar progress={60} height="8px" />
                    <Button variant="glass" fullWidth size="small" style={{ marginTop: '24px', borderRadius: '12px' }} onClick={() => navigate('/goals')}>
                        Modify Intentions <ChevronRight size={16} />
                    </Button>
                </Card>

                {/* ── Insight Teaser ── */}
                <div style={{
                    background: 'var(--text-main)', padding: '24px', borderRadius: '32px', color: 'white',
                    display: 'flex', alignItems: 'center', gap: '20px', cursor: 'pointer'
                }} onClick={() => navigate('/insights')}>
                    <div className="flex-center" style={{ width: '48px', height: '48px', background: 'rgba(255,255,255,0.1)', borderRadius: '16px' }}>
                        <TrendingUp size={24} color="var(--primary)" />
                    </div>
                    <div style={{ flex: 1 }}>
                        <div style={{ fontSize: '15px', fontWeight: '700' }}>Insight Summary</div>
                        <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.6)', fontWeight: '500' }}>Your focus peaked at 10 AM.</div>
                    </div>
                    <ChevronRight size={20} style={{ opacity: 0.5 }} />
                </div>

            </main>

            <BottomNav />

            <style>{`
                @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
                @keyframes fadeIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
                @keyframes slideDown { from { opacity: 0; transform: translate(-50%, -20px); } to { opacity: 1; transform: translate(-50%, 0); } }
            `}</style>
        </div>
    );
};

export default Dashboard;

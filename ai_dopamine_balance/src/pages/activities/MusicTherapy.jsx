import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, SkipBack, Pause, SkipForward, Music2, Headphones, Sparkles, Play, Clock } from 'lucide-react';
import Button from '../../components/Button';
import Card from '../../components/Card';

const CATEGORIES = {
    '🌙 Sleep & Calm': {
        tracks: [
            { title: 'Delta Wave Depths', sub: '0.5–4 Hz • Deep Sleep', duration: 300 },
            { title: 'Theta Forest', sub: '4–8 Hz • Light Meditation', duration: 240 },
            { title: 'Lucid Drift', sub: '8 Hz • Hypnagogic State', duration: 360 },
        ]
    },
    '🎯 Deep Focus': {
        tracks: [
            { title: 'Alpha Flow State', sub: '10–12 Hz • Relaxed Focus', duration: 200 },
            { title: 'Beta Precision', sub: '15–20 Hz • Active Thinking', duration: 180 },
            { title: 'Binaural Focus Loop', sub: 'Isochronic • Pure Attention', duration: 210 },
        ]
    },
    '🌿 Nature Sounds': {
        tracks: [
            { title: 'Monsoon Deep', sub: 'Rain + Thunder • Grounding', duration: 400 },
            { title: 'Riverbed Flow', sub: 'Forest Stream • Clarity', duration: 320 },
            { title: 'Ocean Theta', sub: 'Ocean Waves + Alpha', duration: 350 },
        ]
    },
};

const MusicTherapy = () => {
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState('🌙 Sleep & Calm');
    const [trackIdx, setTrackIdx] = useState(0);
    const [isPlaying, setIsPlaying] = useState(true);
    const [elapsed, setElapsed] = useState(0);
    const [totalElapsed, setTotalElapsed] = useState(0);

    const tracks = CATEGORIES[activeTab].tracks;
    const track = tracks[trackIdx];

    // Reset when tab or track changes
    useEffect(() => { setElapsed(0); setIsPlaying(true); }, [activeTab, trackIdx]);

    // Progress timer
    useEffect(() => {
        if (!isPlaying) return;
        const t = setInterval(() => {
            setElapsed(e => {
                if (e + 1 >= track.duration) {
                    // Auto advance to next track
                    setTrackIdx(i => (i + 1) % tracks.length);
                    return 0;
                }
                return e + 1;
            });
            setTotalElapsed(e => e + 1);
        }, 1000);
        return () => clearInterval(t);
    }, [isPlaying, track.duration, tracks.length]);

    const fmt = (s) => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
    const progress = Math.min(100, (elapsed / track.duration) * 100);

    return (
        <div style={{ minHeight: '100vh', background: 'var(--bg-main)', display: 'flex', flexDirection: 'column', padding: '32px 24px', position: 'relative', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', top: '20%', left: '50%', transform: 'translateX(-50%)', width: '500px', height: '500px', background: 'radial-gradient(circle, var(--primary-light) 0%, transparent 70%)', opacity: 0.2, zIndex: 0 }} />

            <header style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '32px', position: 'relative', zIndex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                    <button onClick={() => navigate(-1)} style={{ width: '40px', height: '40px', borderRadius: '12px', background: 'var(--bg-card)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-main)', border: '1px solid var(--border)' }}>
                        <ArrowLeft size={20} />
                    </button>
                    <div>
                        <h2 style={{ fontSize: '18px', fontWeight: '800', color: 'var(--text-main)', margin: 0 }}>Neural Audio</h2>
                        <p style={{ margin: 0, fontSize: '12px', color: 'var(--text-light)', fontWeight: '600' }}>CALMING FREQUENCIES</p>
                    </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', background: 'var(--primary-light)', padding: '8px 14px', borderRadius: 'var(--radius-pill)', color: 'var(--primary)', fontWeight: '800', fontSize: '13px' }}>
                    <Clock size={14} />
                    {fmt(totalElapsed)}
                </div>
            </header>

            <main style={{ maxWidth: '480px', margin: '0 auto', width: '100%', display: 'flex', flexDirection: 'column', gap: '24px', position: 'relative', zIndex: 1 }}>
                {/* Player Card */}
                <Card style={{ padding: '36px 28px', textAlign: 'center', position: 'relative', overflow: 'hidden', border: '1px solid var(--border)' }}>
                    <div style={{ position: 'absolute', bottom: 0, left: 0, width: `${progress}%`, height: '4px', background: 'var(--primary)', transition: 'width 1s linear' }} />

                    {/* Album art */}
                    <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '32px' }}>
                        <div style={{ position: 'relative' }}>
                            <div style={{
                                width: '160px', height: '160px', borderRadius: '48px',
                                background: 'linear-gradient(135deg, var(--primary), var(--primary-light))',
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                color: 'white', boxShadow: '0 20px 40px hsla(var(--primary-h), var(--primary-s), var(--primary-l), 0.3)',
                                animation: isPlaying ? 'slowSpin 8s linear infinite' : 'none'
                            }}>
                                <Music2 size={72} />
                            </div>
                            <div className="flex-center" style={{ position: 'absolute', bottom: '-10px', right: '-10px', width: '44px', height: '44px', borderRadius: '14px', background: 'white', color: 'var(--primary)', boxShadow: 'var(--shadow-md)' }}>
                                <Sparkles size={20} />
                            </div>
                        </div>
                    </div>

                    {/* Track info */}
                    <h3 style={{ fontSize: '22px', fontWeight: '800', color: 'var(--text-main)', margin: '0 0 6px' }}>{track.title}</h3>
                    <p style={{ fontSize: '13px', color: 'var(--text-light)', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '28px' }}>{track.sub}</p>

                    {/* Time */}
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                        <span style={{ fontSize: '12px', fontWeight: '700', color: 'var(--text-ghost)' }}>{fmt(elapsed)}</span>
                        <span style={{ fontSize: '12px', fontWeight: '700', color: 'var(--text-ghost)' }}>{fmt(track.duration)}</span>
                    </div>
                    <div style={{ width: '100%', height: '4px', backgroundColor: 'var(--bg-main)', borderRadius: 'var(--radius-pill)', marginBottom: '28px' }}>
                        <div style={{ height: '100%', width: `${progress}%`, backgroundColor: 'var(--primary)', borderRadius: 'var(--radius-pill)', transition: 'width 1s linear' }} />
                    </div>

                    {/* Controls */}
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '28px' }}>
                        <button onClick={() => setTrackIdx(i => (i - 1 + tracks.length) % tracks.length)} style={{ background: 'transparent', border: 'none', color: 'var(--text-light)', cursor: 'pointer' }}>
                            <SkipBack size={28} />
                        </button>
                        <button onClick={() => setIsPlaying(p => !p)} style={{
                            width: '72px', height: '72px', borderRadius: '24px', background: 'var(--primary)', color: 'white',
                            border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
                            boxShadow: '0 10px 20px hsla(var(--primary-h), var(--primary-s), var(--primary-l), 0.3)'
                        }}>
                            {isPlaying ? <Pause size={36} fill="currentColor" /> : <Play size={36} fill="currentColor" style={{ marginLeft: '4px' }} />}
                        </button>
                        <button onClick={() => setTrackIdx(i => (i + 1) % tracks.length)} style={{ background: 'transparent', border: 'none', color: 'var(--text-light)', cursor: 'pointer' }}>
                            <SkipForward size={28} />
                        </button>
                    </div>
                </Card>

                {/* Category tabs */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', justifyContent: 'center' }}>
                    {Object.keys(CATEGORIES).map(tab => (
                        <button key={tab} onClick={() => { setActiveTab(tab); setTrackIdx(0); }} style={{
                            padding: '10px 18px', borderRadius: 'var(--radius-pill)', fontSize: '13px', fontWeight: '700',
                            border: '1px solid var(--border)',
                            background: activeTab === tab ? 'var(--primary)' : 'var(--bg-card)',
                            color: activeTab === tab ? 'white' : 'var(--text-main)',
                            cursor: 'pointer', transition: 'var(--transition)'
                        }}>{tab}</button>
                    ))}
                </div>

                {/* Track list */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    {tracks.map((t, i) => (
                        <div key={i} onClick={() => setTrackIdx(i)} style={{
                            padding: '14px 18px', borderRadius: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                            background: trackIdx === i ? 'var(--primary-light)' : 'var(--bg-card)',
                            border: `1px solid ${trackIdx === i ? 'var(--primary)' : 'var(--border)'}`,
                            cursor: 'pointer', transition: 'all 0.2s'
                        }}>
                            <div>
                                <div style={{ fontSize: '14px', fontWeight: '800', color: trackIdx === i ? 'var(--primary)' : 'var(--text-main)' }}>{t.title}</div>
                                <div style={{ fontSize: '11px', color: 'var(--text-ghost)', fontWeight: '600' }}>{t.sub}</div>
                            </div>
                            <span style={{ fontSize: '12px', fontWeight: '700', color: 'var(--text-ghost)' }}>{fmt(t.duration)}</span>
                        </div>
                    ))}
                </div>

                <Button variant="primary" fullWidth size="large"
                    onClick={() => navigate('/completion', { state: { activity: 'Alpha Wave Audio', duration: totalElapsed, score: track.title } })}>
                    Finish Session
                </Button>
            </main>

            <style>{`
                @keyframes slowSpin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
            `}</style>
        </div>
    );
};

export default MusicTherapy;

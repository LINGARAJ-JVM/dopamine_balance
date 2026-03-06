import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Wind } from 'lucide-react';
import Button from '../../components/Button';

const PHASES = [
    { name: 'IN', label: 'Inhale Deeply', duration: 4, size: 240, color: 'var(--primary)' },
    { name: 'HOLD', label: 'Retain Focus', duration: 4, size: 260, color: 'var(--success)' },
    { name: 'OUT', label: 'Exhale Tension', duration: 4, size: 160, color: 'var(--primary-light)' },
];
const TOTAL_CYCLES = 4;

const Breathing = () => {
    const navigate = useNavigate();
    const [phaseIdx, setPhaseIdx] = useState(0);
    const [cycle, setCycle] = useState(1);
    const [phaseTime, setPhaseTime] = useState(PHASES[0].duration);
    const [done, setDone] = useState(false);
    const [elapsed, setElapsed] = useState(0);

    const phase = PHASES[phaseIdx];

    // Phase cycling
    useEffect(() => {
        if (done) return;
        if (phaseTime <= 0) {
            const nextIdx = (phaseIdx + 1) % PHASES.length;
            if (nextIdx === 0) {
                if (cycle >= TOTAL_CYCLES) { setDone(true); return; }
                setCycle(c => c + 1);
            }
            setPhaseIdx(nextIdx);
            setPhaseTime(PHASES[nextIdx].duration);
        }
        const t = setTimeout(() => {
            setPhaseTime(p => p - 1);
            setElapsed(e => e + 1);
        }, 1000);
        return () => clearTimeout(t);
    }, [phaseTime, phaseIdx, cycle, done]);

    const totalDuration = TOTAL_CYCLES * PHASES.reduce((s, p) => s + p.duration, 0);
    const progress = Math.round((elapsed / totalDuration) * 100);

    const bgGradient = phaseIdx === 0
        ? 'radial-gradient(circle, var(--primary-light) 0%, transparent 70%)'
        : phaseIdx === 1
            ? 'radial-gradient(circle, var(--success-light) 0%, transparent 70%)'
            : 'radial-gradient(circle, hsla(215,85%,90%,1) 0%, transparent 70%)';

    if (done) {
        return (
            <div style={{ minHeight: '100vh', background: 'var(--bg-main)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '32px' }}>
                <div style={{ textAlign: 'center', maxWidth: '360px' }}>
                    <div style={{ fontSize: '64px', marginBottom: '20px' }}>🌬️</div>
                    <h2 style={{ fontSize: '28px', fontWeight: '800', color: 'var(--text-main)', margin: '0 0 8px' }}>Breathing Complete</h2>
                    <p style={{ fontSize: '15px', color: 'var(--text-light)', fontWeight: '600', marginBottom: '12px' }}>{TOTAL_CYCLES} cycles · {totalDuration}s · Vagus nerve reset</p>
                    <div style={{ background: 'var(--success-light)', borderRadius: '20px', padding: '16px', marginBottom: '28px' }}>
                        <p style={{ margin: 0, fontSize: '13px', fontWeight: '700', color: 'var(--success)' }}>Cortisol levels stabilised. Heart rate variability improved.</p>
                    </div>
                    <Button variant="primary" fullWidth size="large"
                        onClick={() => navigate('/completion', { state: { activity: 'Vagus Nerve Reset', duration: totalDuration, score: `${TOTAL_CYCLES} cycles` } })}>
                        Finish Session
                    </Button>
                </div>
            </div>
        );
    }

    return (
        <div style={{ minHeight: '100vh', background: 'var(--bg-main)', display: 'flex', flexDirection: 'column', padding: '32px 24px', position: 'relative', overflow: 'hidden' }}>
            {/* Animated ambient glow */}
            <div style={{
                position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)',
                width: '600px', height: '600px', background: bgGradient,
                opacity: 0.2, transition: 'all 4s ease-in-out', zIndex: 0
            }} />

            <header style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '40px', position: 'relative', zIndex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                    <button onClick={() => navigate(-1)} style={{ width: '40px', height: '40px', borderRadius: '12px', background: 'var(--bg-card)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-main)', border: '1px solid var(--border)' }}>
                        <ArrowLeft size={20} />
                    </button>
                    <h2 style={{ fontSize: '18px', fontWeight: '800', color: 'var(--text-main)', margin: 0 }}>Neural Expansion</h2>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', background: 'var(--bg-card)', padding: '8px 16px', borderRadius: 'var(--radius-pill)', color: 'var(--primary)', fontWeight: '800', fontSize: '13px', border: '1px solid var(--border)' }}>
                    Cycle {cycle}/{TOTAL_CYCLES}
                </div>
            </header>

            {/* Phase timer bar */}
            <div style={{ position: 'relative', zIndex: 1, marginBottom: '40px' }}>
                <div style={{ width: '100%', height: '6px', background: 'var(--bg-card)', borderRadius: 'var(--radius-pill)', overflow: 'hidden' }}>
                    <div style={{ height: '100%', width: `${(phaseTime / phase.duration) * 100}%`, background: phase.name === 'HOLD' ? 'var(--success)' : 'var(--primary)', borderRadius: 'var(--radius-pill)', transition: 'width 1s linear, background 0.5s' }} />
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '8px' }}>
                    <span style={{ fontSize: '11px', color: 'var(--text-ghost)', fontWeight: '700' }}>Phase: {phase.label}</span>
                    <span style={{ fontSize: '11px', color: 'var(--text-ghost)', fontWeight: '700' }}>{phaseTime}s</span>
                </div>
            </div>

            <main style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', position: 'relative', zIndex: 1 }}>
                <div style={{ textAlign: 'center', marginBottom: '60px' }}>
                    <div className="flex-center" style={{ width: '64px', height: '64px', borderRadius: '20px', background: 'var(--primary-light)', color: 'var(--primary)', margin: '0 auto 24px' }}>
                        <Wind size={32} />
                    </div>
                    <h2 style={{ fontSize: '32px', fontWeight: '800', color: 'var(--text-main)', margin: '0 0 12px', minHeight: '40px', transition: 'all 0.5s' }}>
                        {phase.label}
                    </h2>
                    <p style={{ fontSize: '14px', color: 'var(--text-light)', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '1.5px' }}>
                        {phaseTime}s remaining
                    </p>
                </div>

                {/* Breathing orb */}
                <div style={{ position: 'relative', width: '300px', height: '300px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <div style={{ position: 'absolute', width: '300px', height: '300px', borderRadius: '50%', border: '1px solid var(--border)', opacity: 0.3 }} />
                    <div style={{ position: 'absolute', width: '240px', height: '240px', borderRadius: '50%', border: '1px solid var(--border)', opacity: 0.5 }} />
                    <div style={{
                        width: `${phase.size}px`, height: `${phase.size}px`, borderRadius: '50%',
                        background: phase.name === 'HOLD'
                            ? 'linear-gradient(135deg, var(--success), var(--success-light))'
                            : 'linear-gradient(135deg, var(--primary), var(--primary-light))',
                        boxShadow: '0 20px 50px hsla(var(--primary-h), var(--primary-s), var(--primary-l), 0.3)',
                        transition: 'all 4s ease-in-out',
                        display: 'flex', alignItems: 'center', justifyContent: 'center'
                    }}>
                        <div style={{ width: '20%', height: '20%', borderRadius: '50%', background: 'white', opacity: 0.4 }} />
                    </div>
                </div>

                <p style={{ marginTop: '48px', fontSize: '13px', color: 'var(--text-light)', fontWeight: '500', maxWidth: '240px', textAlign: 'center', lineHeight: '1.6' }}>
                    Synchronize your breath with the expansion of the sphere.
                </p>

                <Button variant="glass" size="small" style={{ marginTop: '24px', borderRadius: 'var(--radius-pill)' }}
                    onClick={() => navigate('/completion', { state: { activity: 'Vagus Nerve Reset', duration: elapsed, score: `${cycle - 1} cycles` } })}>
                    End Early
                </Button>
            </main>
        </div>
    );
};

export default Breathing;

import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Card from '../components/Card';
import Button from '../components/Button';
import EyeDetector from '../components/EyeDetector';
import { Brain, Music, CheckSquare, Clock, ShieldAlert, ArrowRight, Eye, Sparkles, Wind, Puzzle as PuzzleIcon, Smartphone } from 'lucide-react';
import addictionManager from '../services/AddictionManager';
import { useThreshold } from '../ThresholdContext';

const Overlay = () => {
    const navigate = useNavigate();
    const { score, hasBreached, breachedApp, interventionData: ctxIntervention } = useThreshold();
    const [step, setStep] = useState('alert'); // 'alert', 'analysis', 'recommend'
    const [strainScore, setStrainScore] = useState(null);
    const [interventionData, setInterventionData] = useState(
        ctxIntervention || { score: score || 85, context: 'GENERAL', activity: 'Chess_Puzzle', app: breachedApp }
    );

    useEffect(() => {
        const handleIntervention = (e) => {
            setInterventionData(e.detail);
            setStep('alert');
        };

        window.addEventListener('dopabal_intervention', handleIntervention);
        return () => window.removeEventListener('dopabal_intervention', handleIntervention);
    }, []);

    // Sync with context if navigated here after a breach
    useEffect(() => {
        if (ctxIntervention) {
            setInterventionData(ctxIntervention);
        }
    }, [ctxIntervention]);

    const handleAnalysisComplete = (score) => {
        setStrainScore(score);
        // If high eye fatigue detected, force eye exercise
        if (score > 70) {
            setInterventionData(prev => ({ ...prev, activity: 'Eye_Exercise' }));
        }
        setStep('recommend');
    };

    const getActivityDetails = () => {
        switch (interventionData.activity) {
            case 'Eye_Exercise':
                return {
                    title: 'Guided Eye Relief',
                    desc: 'Systematic relaxation technique to restore optical focus.',
                    icon: <Eye size={48} />,
                    path: '/activity/eye',
                    emoji: '👁️'
                };
            case 'Breathing_Exercise':
                return {
                    title: 'Vagus Nerve Reset',
                    desc: 'Deep rhythmic breathing to lower cortisol and stress levels.',
                    icon: <Wind size={48} />,
                    path: '/activity/breathing',
                    emoji: '🌬️'
                };
            case 'Puzzle':
                return {
                    title: 'Cognitive Shift',
                    desc: 'A quick spatial reasoning puzzle to break the doomscroll loop.',
                    icon: <PuzzleIcon size={48} />,
                    path: '/activity/puzzle',
                    emoji: '🧩'
                };
            case 'Music_Therapy':
                return {
                    title: 'Alpha Wave Audio',
                    desc: 'Neural audio frequencies to help your brain transition to rest.',
                    icon: <Music size={48} />,
                    path: '/activity/music',
                    emoji: '🎵'
                };
            case 'Social_Challenge':
                return {
                    title: 'Real-World Connection',
                    desc: 'A small challenge to reconnect with your immediate surroundings.',
                    icon: <Sparkles size={48} />,
                    path: '/social',
                    emoji: '🤝'
                };
            default:
                return {
                    title: 'Strategic Chess',
                    desc: 'Engage your high-level logic to override impulsive behavior.',
                    icon: <Brain size={48} />,
                    path: '/activity/chess',
                    emoji: '♟️'
                };
        }
    };

    const details = getActivityDetails();

    return (
        <div style={{
            minHeight: '100vh',
            backgroundColor: 'var(--bg-main)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            padding: '32px 24px',
            position: 'relative',
            overflow: 'hidden'
        }}>
            {/* Animated Background Orbs */}
            <div style={{ position: 'absolute', top: '-10%', right: '-10%', width: '300px', height: '300px', background: 'var(--primary-light)', filter: 'blur(100px)', opacity: 0.3, borderRadius: '50%', zIndex: 0 }} />
            <div style={{ position: 'absolute', bottom: '-10%', left: '-10%', width: '300px', height: '300px', background: 'var(--success-light)', filter: 'blur(100px)', opacity: 0.2, borderRadius: '50%', zIndex: 0 }} />

            <div style={{ maxWidth: '480px', margin: '0 auto', width: '100%', position: 'relative', zIndex: 1 }}>

                {step === 'alert' && (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
                        <div style={{ textAlign: 'center' }}>
                            <div className="flex-center" style={{ width: '80px', height: '80px', borderRadius: '28px', background: 'hsla(0, 85%, 60%, 0.1)', color: 'var(--danger)', margin: '0 auto 24px', boxShadow: '0 10px 20px hsla(0, 85%, 60%, 0.1)' }}>
                                <ShieldAlert size={40} />
                            </div>
                            <h2 className="zen-title" style={{ fontSize: '32px', margin: '0 0 12px' }}>Dopamine Drift</h2>

                            {/* Breached App Badge */}
                            {interventionData.app && (
                                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', marginBottom: '12px' }}>
                                    <div style={{ padding: '6px 14px', borderRadius: 'var(--radius-pill)', background: 'var(--bg-card)', border: '1px solid var(--border)', fontSize: '13px', fontWeight: '800', color: 'var(--text-main)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                                        <Smartphone size={14} color="var(--danger)" />
                                        {interventionData.app} limit reached
                                    </div>
                                </div>
                            )}

                            <div style={{ padding: '8px 16px', borderRadius: 'var(--radius-pill)', background: 'var(--danger)', color: 'white', display: 'inline-block', fontSize: '12px', fontWeight: '800', marginBottom: '20px' }}>
                                ADDICTION SCORE: {interventionData.score} / {addictionManager.addictionThreshold}
                            </div>

                            <p style={{ fontSize: '18px', color: 'var(--text-main)', fontWeight: '700', lineHeight: '1.4' }}>
                                {interventionData.context === 'BOREDOM' && "Restless behavior detected. Your brain is hunting for cheap rewards."}
                                {interventionData.context === 'LONELINESS' && "Passive connection detected. Let's shift to meaningful interaction."}
                                {interventionData.context === 'INSOMNIA' && "Late-night drift detected. Your primary goal right now is recovery."}
                                {interventionData.context === 'STRESS' && "Stress-scrolled patterns detected. Let's reset your vagus nerve."}
                                {interventionData.context === 'GENERAL' && "Addiction pattern detected. It's time to re-align with your intentions."}
                            </p>
                        </div>

                        <Card className="zen-card" style={{ padding: '24px', background: 'white', border: 'none', display: 'flex', gap: '20px', alignItems: 'center' }}>
                            <div className="flex-center" style={{ width: '56px', height: '56px', background: 'var(--primary-light)', color: 'var(--primary)', borderRadius: '18px' }}>
                                <Sparkles size={28} />
                            </div>
                            <div style={{ flex: 1 }}>
                                <h4 style={{ fontSize: '15px', fontWeight: '800', color: 'var(--text-main)', margin: '0 0 4px' }}>Therapeutic Activities Unlocked 🔓</h4>
                                <p style={{ fontSize: '13px', color: 'var(--text-ghost)', margin: 0, fontWeight: '600' }}>Eye detection, puzzles, music & more are now active. Complete a session to reset.</p>
                            </div>
                        </Card>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                            <Button variant="primary" fullWidth size="large" onClick={() => setStep('analysis')} style={{ padding: '20px' }}>
                                Begin Neural Reset
                                <ArrowRight size={20} style={{ marginLeft: '8px' }} />
                            </Button>
                        </div>
                    </div>
                )}

                {step === 'analysis' && (
                    <div style={{ animation: 'fadeIn 0.5s ease-out' }}>
                        <EyeDetector onAnalysisComplete={handleAnalysisComplete} />
                    </div>
                )}

                {step === 'recommend' && (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '32px', animation: 'fadeIn 0.5s ease-out' }}>
                        <div style={{ textAlign: 'center' }}>
                            <div className="flex-center" style={{ width: '80px', height: '80px', borderRadius: '28px', background: 'var(--success-light)', color: 'var(--success)', margin: '0 auto 24px' }}>
                                <Sparkles size={40} />
                            </div>
                            <h2 style={{ fontSize: '28px', fontWeight: '800', color: 'var(--text-main)', margin: '0 0 12px' }}>Recovery Selection</h2>
                            <p style={{ fontSize: '16px', color: 'var(--text-light)', fontWeight: '500' }}>
                                Stabilizing neural activity via: <span style={{ color: 'var(--primary)', fontWeight: '800' }}>{interventionData.activity}</span>
                            </p>
                        </div>

                        <Card style={{ padding: '32px', border: '2px solid var(--primary)', position: 'relative', overflow: 'hidden' }}>
                            <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '4px', background: 'linear-gradient(90deg, var(--primary), var(--success))' }} />
                            <div style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '20px' }}>
                                <div style={{ fontSize: '48px' }}>{details.emoji}</div>
                                <div>
                                    <h3 style={{ fontSize: '20px', fontWeight: '800', color: 'var(--text-main)', margin: '0 0 8px' }}>{details.title}</h3>
                                    <p style={{ fontSize: '14px', color: 'var(--text-light)', fontWeight: '500', margin: 0 }}>{details.desc}</p>
                                </div>
                                <Button variant="primary" fullWidth size="large" style={{ borderRadius: 'var(--radius-pill)' }} onClick={() => navigate(details.path)}>
                                    Start Session • 60s
                                </Button>
                            </div>
                        </Card>
                    </div>
                )}

            </div>
        </div>
    );
};

export default Overlay;

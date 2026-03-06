import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Card from '../components/Card';
import Button from '../components/Button';
import EyeDetector from '../components/EyeDetector';
import { Sparkles, ShieldCheck, Eye, ArrowRight, ArrowLeft } from 'lucide-react';

const Onboarding = () => {
    const navigate = useNavigate();
    const [step, setStep] = useState(1);
    const totalSteps = 4;

    const nextStep = () => setStep((s) => Math.min(s + 1, totalSteps));
    const prevStep = () => setStep((s) => Math.max(s - 1, 1));

    return (
        <div style={{
            minHeight: '100vh',
            background: 'var(--zen-bg)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '40px 24px',
            position: 'relative',
            overflow: 'hidden'
        }}>
            {/* Ambient background decoration */}
            <div style={{ position: 'absolute', top: '10%', right: '10%', width: '400px', height: '400px', background: 'var(--primary-light)', filter: 'blur(120px)', opacity: 0.4, borderRadius: '50%', zIndex: 0 }} />

            <div style={{ width: '100%', maxWidth: '500px', position: 'relative', zIndex: 1 }}>

                {/* Minimalist Progress Indicator */}
                <div style={{ display: 'flex', justifyContent: 'center', gap: '8px', marginBottom: '48px' }}>
                    {[1, 2, 3, 4].map(i => (
                        <div key={i} style={{
                            width: i === step ? '32px' : '8px',
                            height: '8px',
                            borderRadius: '4px',
                            backgroundColor: i === step ? 'var(--primary)' : 'var(--zen-border)',
                            transition: 'var(--transition)'
                        }} />
                    ))}
                </div>

                <div style={{ animation: 'fadeIn 0.6s cubic-bezier(0.16, 1, 0.3, 1)' }}>
                    {step === 1 && (
                        <div style={{ textAlign: 'center' }}>
                            <div className="flex-center" style={{ width: '100px', height: '100px', background: 'white', borderRadius: '32px', margin: '0 auto 40px', boxShadow: 'var(--shadow-zen)' }}>
                                <Sparkles size={48} color="var(--primary)" />
                            </div>
                            <h1 className="zen-title" style={{ marginBottom: '20px' }}>The Digital Mirror</h1>
                            <p className="zen-text" style={{ marginBottom: '48px', lineHeight: '1.7' }}>
                                Your digital habits are a reflection of your focus. DopaBal helps you clear the haze and reclaim your natural baseline.
                            </p>
                            <Button variant="primary" fullWidth size="large" onClick={nextStep} style={{ borderRadius: 'var(--radius-zen)' }}>
                                Begin Calibration <ArrowRight size={20} style={{ marginLeft: '8px' }} />
                            </Button>
                        </div>
                    )}

                    {step === 2 && (
                        <div style={{ textAlign: 'center' }}>
                            <div className="flex-center" style={{ width: '80px', height: '80px', background: 'var(--primary-light)', color: 'var(--primary)', borderRadius: '24px', margin: '0 auto 32px' }}>
                                <Eye size={36} />
                            </div>
                            <h2 className="zen-title" style={{ marginBottom: '16px' }}>Ocular Baseline</h2>
                            <p className="zen-text" style={{ marginBottom: '32px' }}>
                                To calculate your dopamine drift, we first need to calibrate your eye fatigue levels locally.
                            </p>

                            <div style={{ marginBottom: '40px', transform: 'scale(0.95)' }}>
                                <EyeDetector onAnalysisComplete={() => { }} />
                            </div>

                            <div style={{ display: 'flex', gap: '16px' }}>
                                <Button variant="secondary" style={{ flex: 1 }} onClick={prevStep}>Back</Button>
                                <Button variant="primary" style={{ flex: 2 }} onClick={nextStep}>Baseline Captured</Button>
                            </div>
                        </div>
                    )}

                    {step === 3 && (
                        <div>
                            <div style={{ textAlign: 'center', marginBottom: '40px' }}>
                                <div className="flex-center" style={{ width: '80px', height: '80px', background: 'var(--success-light)', color: 'var(--success)', borderRadius: '24px', margin: '0 auto 32px' }}>
                                    <ShieldCheck size={36} />
                                </div>
                                <h2 className="zen-title" style={{ marginBottom: '16px' }}>Sanctuary Protocol</h2>
                                <p className="zen-text">Your data is yours alone. Our AI operates entirely on-device, creating a private sanctuary for your focus.</p>
                            </div>

                            <div className="glass-extreme" style={{ padding: '24px', borderRadius: '20px', marginBottom: '40px' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '20px' }}>
                                    <div style={{ width: '44px', height: '44px', borderRadius: '12px', background: 'var(--zen-bg)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>🔒</div>
                                    <div style={{ flex: 1 }}>
                                        <div style={{ fontSize: '15px', fontWeight: '700', color: 'var(--text-main)' }}>On-Device Encryption</div>
                                        <div style={{ fontSize: '13px', color: 'var(--text-ghost)', fontWeight: '600' }}>Biometric-level security standards</div>
                                    </div>
                                </div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                                    <div style={{ width: '44px', height: '44px', borderRadius: '12px', background: 'var(--zen-bg)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>🚫</div>
                                    <div style={{ flex: 1 }}>
                                        <div style={{ fontSize: '15px', fontWeight: '700', color: 'var(--text-main)' }}>No Cloud Latency</div>
                                        <div style={{ fontSize: '13px', color: 'var(--text-ghost)', fontWeight: '600' }}>Real-time nudges with zero data leaks</div>
                                    </div>
                                </div>
                            </div>

                            <Button variant="primary" fullWidth size="large" onClick={nextStep}>Acquire Sanctuary</Button>
                        </div>
                    )}

                    {step === 4 && (
                        <div style={{ textAlign: 'center' }}>
                            <div style={{ fontSize: '72px', marginBottom: '32px' }}>🌱</div>
                            <h2 className="zen-title" style={{ marginBottom: '16px' }}>A New State of Being</h2>
                            <p className="zen-text" style={{ marginBottom: '48px' }}>
                                Your transformation begins now. We will gently nudge you when we detect drifting focus.
                            </p>
                            <Button
                                variant="primary"
                                fullWidth
                                size="large"
                                onClick={() => navigate('/dashboard')}
                                style={{ boxShadow: 'var(--shadow-focus)' }}
                            >
                                Enter Dashboard &rarr;
                            </Button>
                        </div>
                    )}
                </div>

                <style>
                    {`
                        @keyframes fadeIn {
                            from { opacity: 0; transform: translateY(20px); }
                            to { opacity: 1; transform: translateY(0); }
                        }
                    `}
                </style>
            </div>
        </div>
    );
};

export default Onboarding;

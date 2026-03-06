import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import TopNav from '../components/TopNav';
import BottomNav from '../components/BottomNav';
import Card from '../components/Card';
import Button from '../components/Button';
import { Shield, Smartphone, Lock, ArrowLeft } from 'lucide-react';

const GuardianSetup = () => {
    const navigate = useNavigate();
    const [guardianNumber, setGuardianNumber] = useState('');
    const [step, setStep] = useState(1); // 1: Number, 2: Verification

    return (
        <div style={{ minHeight: '100vh', background: 'var(--zen-bg)', paddingBottom: '120px' }}>
            <header style={{
                padding: '40px 24px 20px',
                background: 'white',
                borderBottom: '1px solid var(--zen-border)',
                display: 'flex', alignItems: 'center', gap: '20px'
            }}>
                <button onClick={() => navigate(-1)} style={{ width: '44px', height: '44px', borderRadius: '14px', background: 'var(--zen-bg)', border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <ArrowLeft size={20} />
                </button>
                <h2 className="zen-title" style={{ fontSize: '24px', margin: 0 }}>Guardian Node</h2>
            </header>

            <main style={{ padding: '24px', maxWidth: '500px', margin: '0 auto' }}>
                <Card className="zen-card" style={{ padding: '32px', textAlign: 'center' }}>
                    <div className="flex-center" style={{ width: '80px', height: '80px', background: 'var(--primary-light)', color: 'var(--primary)', borderRadius: '28px', margin: '0 auto 32px' }}>
                        <Shield size={40} />
                    </div>

                    <h3 style={{ fontSize: '22px', fontWeight: '800', marginBottom: '12px' }}>Anti-Uninstall Protection</h3>
                    <p style={{ fontSize: '15px', color: 'var(--text-ghost)', marginBottom: '32px', fontWeight: '600', lineHeight: '1.6' }}>
                        Pair a guardian's device. To remove this application, an OTP from the guardian will be required.
                    </p>

                    {step === 1 ? (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                            <div style={{ textAlign: 'left' }}>
                                <label style={{ fontSize: '11px', fontWeight: '800', color: 'var(--text-ghost)', textTransform: 'uppercase', letterSpacing: '1px', marginLeft: '4px' }}>Guardian Phone Number</label>
                                <input
                                    type="tel"
                                    placeholder="+91 XXXXX XXXXX"
                                    value={guardianNumber}
                                    onChange={(e) => setGuardianNumber(e.target.value)}
                                    style={{
                                        width: '100%', padding: '16px', borderRadius: '16px', border: '1px solid var(--zen-border)',
                                        marginTop: '8px', fontSize: '16px', fontWeight: '700'
                                    }}
                                />
                            </div>
                            <Button variant="primary" fullWidth size="large" onClick={() => setStep(2)}>
                                Link Guardian
                            </Button>
                        </div>
                    ) : (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                            <p style={{ fontSize: '14px', fontWeight: '700', color: 'var(--success)' }}>
                                Verification SMS sent to {guardianNumber}
                            </p>
                            <input
                                type="text"
                                placeholder="Enter 6-digit OTP"
                                style={{
                                    width: '100%', padding: '16px', borderRadius: '16px', border: '1px solid var(--zen-border)',
                                    fontSize: '18px', fontWeight: '800', textAlign: 'center', letterSpacing: '4px'
                                }}
                            />
                            <Button variant="primary" fullWidth size="large" onClick={() => navigate('/dashboard')}>
                                Complete Pairing
                            </Button>
                        </div>
                    )}
                </Card>

                <div style={{ marginTop: '32px', display: 'flex', gap: '16px', alignItems: 'center', padding: '16px', background: 'hsla(var(--primary-h), 100%, 50%, 0.05)', borderRadius: '20px', border: '1px solid hsla(var(--primary-h), 100%, 50%, 0.1)' }}>
                    <Lock size={20} color="var(--primary)" />
                    <span style={{ fontSize: '13px', color: 'var(--primary)', fontWeight: '700' }}>Local processing active. No camera data shared with Guardian.</span>
                </div>
            </main>

            <BottomNav />
        </div>
    );
};

export default GuardianSetup;

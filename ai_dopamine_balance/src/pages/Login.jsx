import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import Card from '../components/Card';
import Button from '../components/Button';
import Input from '../components/Input';
import { Brain, ArrowLeft, ShieldCheck } from 'lucide-react';

const Login = () => {
    const navigate = useNavigate();
    const [step, setStep] = useState('PHONE'); // PHONE or OTP
    const [otp, setOtp] = useState(['', '', '', '', '', '']);
    const inputsRef = useRef([]);

    const handleSendOtp = () => {
        setStep('OTP');
    };

    const handleOtpChange = (index, value) => {
        if (!/^[0-9]?$/.test(value)) return;
        const newOtp = [...otp];
        newOtp[index] = value;
        setOtp(newOtp);

        // Auto-advance
        if (value && index < 5) {
            inputsRef.current[index + 1].focus();
        }
    };

    const handleKeyDown = (index, e) => {
        if (e.key === 'Backspace' && !otp[index] && index > 0) {
            inputsRef.current[index - 1].focus();
        }
    };

    return (
        <div className="flex-center" style={{
            minHeight: '100vh',
            background: 'var(--bg-main)',
            position: 'relative',
            overflow: 'hidden',
            padding: '24px'
        }}>
            {/* Artistic Background Blobs */}
            <div style={{ position: 'absolute', width: '800px', height: '800px', background: 'radial-gradient(circle, hsla(var(--primary-h), var(--primary-s), var(--primary-l), 0.08) 0%, transparent 70%)', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', zIndex: 0 }} />
            <div style={{ position: 'absolute', width: '400px', height: '400px', background: 'radial-gradient(circle, hsla(150, 60%, 45%, 0.05) 0%, transparent 70%)', top: '10%', right: '10%', zIndex: 0 }} />

            <div style={{ zIndex: 1, width: '100%', maxWidth: '480px' }}>
                <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '40px' }}>
                    <div className="flex-center" style={{ width: '56px', height: '56px', background: 'var(--primary)', borderRadius: '16px', boxShadow: '0 12px 24px hsla(var(--primary-h), var(--primary-s), var(--primary-l), 0.2)' }}>
                        <Brain color="white" size={32} />
                    </div>
                </div>

                <Card glass style={{ padding: '48px', borderRadius: 'var(--radius-xl)', position: 'relative' }}>
                    {step === 'OTP' && (
                        <button
                            onClick={() => setStep('PHONE')}
                            style={{ position: 'absolute', top: '24px', left: '24px', color: 'var(--text-light)', display: 'flex', alignItems: 'center', gap: '6px', fontSize: '13px', fontWeight: '600' }}
                        >
                            <ArrowLeft size={16} />
                            Back
                        </button>
                    )}

                    <div style={{ textAlign: 'center', marginBottom: '40px' }}>
                        <h2 className="page-heading" style={{ color: 'var(--text-main)', marginBottom: '12px' }}>
                            {step === 'PHONE' ? 'Welcome Back' : 'Security Check'}
                        </h2>
                        <p className="body-text" style={{ fontSize: '15px' }}>
                            {step === 'PHONE'
                                ? 'Enter your credentials to continue your wellness journey.'
                                : 'We\'ve sent a 6-digit verification code to your phone.'}
                        </p>
                    </div>

                    {step === 'PHONE' ? (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
                            <Input label="Phone Number" placeholder="+91 XXXXX XXXXX" />
                            <Button variant="primary" fullWidth size="large" onClick={handleSendOtp}>Send Code</Button>
                        </div>
                    ) : (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', gap: '10px' }}>
                                    {otp.map((digit, i) => (
                                        <input
                                            key={i}
                                            ref={el => inputsRef.current[i] = el}
                                            type="text"
                                            maxLength={1}
                                            value={digit}
                                            onChange={(e) => handleOtpChange(i, e.target.value)}
                                            onKeyDown={(e) => handleKeyDown(i, e)}
                                            autoFocus={i === 0}
                                            style={{
                                                width: '100%', height: '64px',
                                                textAlign: 'center', fontSize: '26px', fontWeight: '800', fontFamily: 'var(--font-heading)',
                                                border: `2px solid ${digit ? 'var(--primary)' : 'var(--border)'}`,
                                                borderRadius: 'var(--radius-md)',
                                                backgroundColor: digit ? 'var(--primary-light)' : 'transparent',
                                                color: 'var(--text-main)',
                                                outline: 'none',
                                                transition: 'var(--transition)',
                                                boxShadow: digit ? '0 4px 12px hsla(var(--primary-h), var(--primary-s), var(--primary-l), 0.1)' : 'none'
                                            }}
                                        />
                                    ))}
                                </div>
                            </div>
                            <Button variant="primary" fullWidth size="large" onClick={() => navigate('/dashboard')}>Verify OTP</Button>

                            <div style={{ textAlign: 'center' }}>
                                <p className="body-text" style={{ fontSize: '13px' }}>
                                    Didn't receive the code? <button style={{ color: 'var(--primary)', fontWeight: '700' }}>Resend</button>
                                </p>
                            </div>
                        </div>
                    )}
                </Card>

                <div className="flex-center" style={{ gap: '8px', marginTop: '32px', color: 'var(--text-light)', fontSize: '13px', fontWeight: '500' }}>
                    <ShieldCheck size={16} />
                    <span>Secure, encrypted authentication</span>
                </div>
            </div>
        </div>
    );
};

export default Login;

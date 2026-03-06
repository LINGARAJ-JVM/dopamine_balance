import { useState } from 'react';
import { ShieldCheck, X, Smartphone, Lock } from 'lucide-react';

interface GuardianOTPProps {
    isOpen: boolean;
    onClose: () => void;
    onVerify: () => void;
    actionLabel: string;
}

export default function GuardianOTP({ isOpen, onClose, onVerify, actionLabel }: GuardianOTPProps) {
    const [otp, setOtp] = useState(['', '', '', '']);
    const [error, setError] = useState(false);

    if (!isOpen) return null;

    const handleInput = (index: number, val: string) => {
        if (!/^\d*$/.test(val)) return;
        const newOtp = [...otp];
        newOtp[index] = val.slice(-1);
        setOtp(newOtp);

        // Auto focus next
        if (val && index < 3) {
            const next = document.getElementById(`otp-${index + 1}`);
            next?.focus();
        }
    };

    const handleSubmit = () => {
        const fullOtp = otp.join('');
        if (fullOtp === '1234') { // Mock correct OTP
            onVerify();
            onClose();
        } else {
            setError(true);
            setOtp(['', '', '', '']);
            document.getElementById('otp-0')?.focus();
        }
    };

    return (
        <div style={{
            position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.85)', backdropFilter: 'blur(8px)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, padding: '2rem'
        }}>
            <div className="glass-panel animate-scale-up" style={{ width: '100%', maxWidth: '400px', padding: '2.5rem', position: 'relative' }}>
                <button onClick={onClose} style={{ position: 'absolute', top: '1.5rem', right: '1.5rem', background: 'none', border: 'none', color: 'rgba(255,255,255,0.5)', cursor: 'pointer' }}>
                    <X size={20} />
                </button>

                <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
                    <div style={{ width: '64px', height: '64px', background: 'rgba(255, 62, 62, 0.1)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem', border: '1px solid rgba(255, 62, 62, 0.2)' }}>
                        <ShieldCheck size={32} color="var(--color-accent-danger)" />
                    </div>
                    <h3 style={{ margin: '0 0 0.5rem 0', fontSize: '1.25rem' }}>Guardian Verification</h3>
                    <p style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)', margin: 0 }}>
                        Attempting to: <strong style={{ color: '#fff' }}>{actionLabel}</strong>
                    </p>
                </div>

                <div style={{ background: 'rgba(255,255,255,0.03)', borderRadius: '12px', padding: '1.5rem', marginBottom: '2rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem', color: 'var(--color-text-secondary)' }}>
                        <Smartphone size={16} />
                        <span style={{ fontSize: '0.75rem', letterSpacing: '1px' }}>OTP SENT TO GUARDIAN: +91 ******42</span>
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'center', gap: '0.75rem' }}>
                        {otp.map((digit, i) => (
                            <input
                                key={i}
                                id={`otp-${i}`}
                                type="text"
                                value={digit}
                                onChange={(e) => handleInput(i, e.target.value)}
                                style={{
                                    width: '3.5rem', height: '4rem', textAlign: 'center', fontSize: '1.5rem', fontWeight: 800,
                                    background: 'rgba(0,0,0,0.3)', border: `2px solid ${error ? 'var(--color-accent-danger)' : 'rgba(255,255,255,0.1)'}`,
                                    borderRadius: '12px', color: '#fff'
                                }}
                            />
                        ))}
                    </div>
                </div>

                {error && (
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--color-accent-danger)', fontSize: '0.8rem', marginBottom: '1.5rem', justifyContent: 'center' }}>
                        <Lock size={14} />
                        <span>Invalid authentication token. Guardian notified.</span>
                    </div>
                )}

                <button className="btn btn-primary" onClick={handleSubmit} style={{ width: '100%' }}>
                    Verify & Proceed
                </button>
            </div>
        </div>
    );
}

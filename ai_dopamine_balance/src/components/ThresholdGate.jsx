import React, { useEffect, useState } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useThreshold } from '../ThresholdContext';
import { Lock } from 'lucide-react';

/**
 * ThresholdGate
 * Route guard component for all therapeutic activity routes.
 * Only allows access when the user's addiction score has breached the threshold.
 * Otherwise, shows a brief lock message then redirects to the dashboard.
 */
const ThresholdGate = ({ children }) => {
    const { hasBreached } = useThreshold();
    const location = useLocation();
    const [showLock, setShowLock] = useState(false);

    useEffect(() => {
        // If not breached and someone navigates here directly, briefly show lock screen
        if (!hasBreached) {
            setShowLock(true);
            const t = setTimeout(() => setShowLock(false), 2000);
            return () => clearTimeout(t);
        }
    }, [hasBreached, location.pathname]);

    if (!hasBreached) {
        if (showLock) {
            return (
                <div style={{
                    minHeight: '100vh',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    background: 'var(--bg-main)',
                    gap: '20px',
                    padding: '32px',
                    textAlign: 'center'
                }}>
                    <div style={{
                        width: '96px', height: '96px', borderRadius: '32px',
                        background: 'hsla(0, 85%, 60%, 0.08)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        border: '2px solid hsla(0, 85%, 60%, 0.2)',
                        animation: 'lockPulse 1.5s ease-in-out infinite'
                    }}>
                        <Lock size={44} color="var(--danger)" />
                    </div>
                    <div>
                        <h2 style={{ fontSize: '22px', fontWeight: '800', color: 'var(--text-main)', margin: '0 0 8px' }}>
                            Activities Locked
                        </h2>
                        <p style={{ fontSize: '14px', color: 'var(--text-light)', fontWeight: '600', maxWidth: '280px' }}>
                            These therapeutic tools activate only when your usage reaches the intervention threshold.
                        </p>
                    </div>
                    <div style={{
                        background: 'var(--bg-card)', border: '1px solid var(--border)',
                        borderRadius: '16px', padding: '14px 24px',
                        fontSize: '13px', color: 'var(--text-ghost)', fontWeight: '700',
                        textTransform: 'uppercase', letterSpacing: '1px'
                    }}>
                        Redirecting to Dashboard…
                    </div>

                    <style>{`
                        @keyframes lockPulse {
                            0%, 100% { box-shadow: 0 0 0 0 hsla(0, 85%, 60%, 0.15); }
                            50% { box-shadow: 0 0 0 16px hsla(0, 85%, 60%, 0); }
                        }
                    `}</style>
                </div>
            );
        }
        // After brief display, redirect to dashboard
        return <Navigate to="/dashboard" replace state={{ locked: true }} />;
    }

    return children;
};

export default ThresholdGate;

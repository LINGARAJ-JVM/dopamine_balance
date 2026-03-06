import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import Button from '../components/Button';
import Card from '../components/Card';
import { Brain, Target, BarChart2, ShieldCheck, Zap, Sparkles } from 'lucide-react';

const LandingPage = () => {
    const navigate = useNavigate();

    return (
        <div style={{
            minHeight: '100vh',
            background: 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)',
            position: 'relative',
            overflow: 'hidden',
            display: 'flex',
            flexDirection: 'column',
        }}>
            {/* High-End Background Orbs */}
            <div style={{ position: 'absolute', top: '-10%', left: '-10%', width: '500px', height: '500px', borderRadius: '50%', background: 'var(--primary)', filter: 'blur(100px)', opacity: 0.1, animation: 'float 15s ease-in-out infinite' }} />
            <div style={{ position: 'absolute', bottom: '-20%', right: '-10%', width: '600px', height: '600px', borderRadius: '50%', background: 'var(--success)', filter: 'blur(120px)', opacity: 0.08, animation: 'float 18s ease-in-out infinite reverse' }} />

            <style>
                {`
          @keyframes float {
            0% { transform: translate(0, 0) rotate(0deg); }
            50% { transform: translate(-30px, 40px) rotate(3deg); }
            100% { transform: translate(0, 0) rotate(0deg); }
          }
        `}
            </style>

            {/* Premium Header */}
            <header style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '32px 60px',
                zIndex: 1,
                position: 'relative'
            }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                    <div className="flex-center" style={{ width: '40px', height: '40px', background: 'var(--primary)', borderRadius: '12px', boxShadow: '0 8px 16px hsla(var(--primary-h), var(--primary-s), var(--primary-l), 0.2)' }}>
                        <Brain color="white" size={24} />
                    </div>
                    <span style={{ fontFamily: 'var(--font-heading)', fontWeight: '800', fontSize: '26px', color: 'var(--text-main)', letterSpacing: '-0.03em' }}>DopaBal</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                    <Link to="/login" style={{ color: 'var(--text-muted)', fontWeight: '600', fontSize: '15px' }}>Sign In</Link>
                    <Button variant="primary" size="small" onClick={() => navigate('/onboarding')} style={{ borderRadius: 'var(--radius-full)' }}>Get Started</Button>
                </div>
            </header>

            {/* Hero Section */}
            <main style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '60px 24px', zIndex: 1, position: 'relative' }}>
                <div className="flex-center" style={{ gap: '8px', padding: '8px 16px', borderRadius: 'var(--radius-full)', background: 'var(--primary-light)', color: 'var(--primary)', fontSize: '14px', fontWeight: '700', marginBottom: '32px', boxShadow: '0 4px 12px rgba(0,0,0,0.03)' }}>
                    <Sparkles size={16} />
                    <span>AI-Powered Digital Wellness</span>
                </div>

                <h1 className="hero-title" style={{ maxWidth: '900px', marginBottom: '32px' }}>
                    Balance Your Screen Time.<br />
                    Reclaim Your <span style={{ color: 'var(--primary)', WebkitTextFillColor: 'initial', background: 'none' }}>Digital Life.</span>
                </h1>

                <p className="body-text" style={{ maxWidth: '600px', marginBottom: '48px', fontSize: '20px', lineHeight: '1.6' }}>
                    Detect unhealthy screen habits in real-time and refocus your energy with personalized, high-value activities.
                </p>

                <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                    <Button variant="primary" size="large" onClick={() => navigate('/onboarding')}>
                        Start Transformation &rarr;
                    </Button>
                    <Link to="/login">
                        <Button variant="secondary" size="large">Watch Demo</Button>
                    </Link>
                </div>
            </main>

            {/* Feature Highlights - Glassmorphism Display */}
            <section style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
                gap: '32px',
                padding: '60px 40px 100px',
                zIndex: 1,
                position: 'relative',
                maxWidth: '1200px',
                margin: '0 auto'
            }}>
                <Card glass style={{ textAlign: 'center' }}>
                    <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '24px' }}>
                        <div className="flex-center" style={{ width: '64px', height: '64px', background: 'hsla(var(--primary-h), var(--primary-s), var(--primary-l), 0.1)', borderRadius: '20px', color: 'var(--primary)' }}>
                            <Zap size={32} />
                        </div>
                    </div>
                    <h3 className="section-heading" style={{ marginBottom: '16px' }}>Instant Detection</h3>
                    <p className="body-text">Neural networks analyze your usage patterns locally and securely on your device.</p>
                </Card>

                <Card glass style={{ textAlign: 'center' }}>
                    <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '24px' }}>
                        <div className="flex-center" style={{ width: '64px', height: '64px', background: 'hsla(150, 60%, 45%, 0.1)', borderRadius: '20px', color: 'var(--success)' }}>
                            <Target size={32} />
                        </div>
                    </div>
                    <h3 className="section-heading" style={{ marginBottom: '16px' }}>Smart Redirects</h3>
                    <p className="body-text">Get nudged toward meaningful goals exactly when you start mindlessly scrolling.</p>
                </Card>

                <Card glass style={{ textAlign: 'center' }}>
                    <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '24px' }}>
                        <div className="flex-center" style={{ width: '64px', height: '64px', background: 'hsla(200, 80%, 50%, 0.1)', borderRadius: '20px', color: 'var(--info)' }}>
                            < ShieldCheck size={32} />
                        </div>
                    </div>
                    <h3 className="section-heading" style={{ marginBottom: '16px' }}>Privacy First</h3>
                    <p className="body-text">No data ever leaves your device. Your digital habits are strictly between you and DopaBal.</p>
                </Card>
            </section>

            {/* Footer */}
            <footer style={{
                textAlign: 'center',
                padding: '40px',
                zIndex: 1,
                position: 'relative',
                borderTop: '1px solid var(--border)'
            }}>
                <div style={{ display: 'flex', justifyContent: 'center', gap: '32px', marginBottom: '24px' }}>
                    <Link to="#" className="body-text" style={{ fontSize: '13px' }}>Privacy Policy</Link>
                    <Link to="#" className="body-text" style={{ fontSize: '13px' }}>Terms of Service</Link>
                    <Link to="#" className="body-text" style={{ fontSize: '13px' }}>Security</Link>
                </div>
                <p style={{ color: 'var(--text-light)', fontSize: '12px', fontWeight: '500', fontFamily: 'var(--font-body)' }}>
                    &copy; 2026 DopaBal AI. Engineering Better Habits.
                </p>
            </footer>
        </div>
    );
};

export default LandingPage;

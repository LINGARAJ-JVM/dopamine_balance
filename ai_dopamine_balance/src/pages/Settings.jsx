import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import BottomNav from '../components/BottomNav';
import Card from '../components/Card';
import Button from '../components/Button';
import { Download, Trash2, Shield, User, Bell, LayoutDashboard, Brain, CheckSquare, ChevronRight, Music, AlertTriangle, Lock, Sliders } from 'lucide-react';
import addictionManager from '../services/AddictionManager';
import usageMonitor from '../services/UsageMonitor';

const Settings = () => {
    const navigate = useNavigate();
    const [toggles, setToggles] = useState({
        guardianUninstall: true,
        eyeTracking: false,
        scrollMonitoring: true,
        appUsage: true,
        remindMeLater: true
    });
    const [threshold, setThresholdState] = useState(addictionManager.addictionThreshold);
    const [appLimits, setAppLimits] = useState({ ...usageMonitor.limits });

    const toggleSwitch = (key) => setToggles({ ...toggles, [key]: !toggles[key] });

    const handleThresholdChange = (val) => {
        const v = parseInt(val);
        setThresholdState(v);
        addictionManager.setThreshold(v);
    };

    const handleAppLimitChange = (app, val) => {
        const v = parseInt(val) || 5;
        setAppLimits(prev => ({ ...prev, [app]: v }));
        usageMonitor.limits[app] = v;
        localStorage.setItem('dopabal_limits', JSON.stringify({ ...appLimits, [app]: v }));
    };

    const thresholdPercent = ((threshold - 40) / (100 - 40)) * 100;

    const renderToggle = (label, key, icon) => (
        <div className="flex-between" style={{ padding: '16px 0', borderBottom: '1px solid var(--border)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                <div className="flex-center" style={{ width: '36px', height: '36px', background: 'var(--bg-main)', borderRadius: '10px', color: 'var(--text-light)' }}>
                    {icon}
                </div>
                <span style={{ fontSize: '15px', color: 'var(--text-main)', fontWeight: '600' }}>{label}</span>
            </div>
            <div
                onClick={() => toggleSwitch(key)}
                style={{
                    width: '48px',
                    height: '26px',
                    borderRadius: 'var(--radius-pill)',
                    backgroundColor: toggles[key] ? 'var(--primary)' : 'var(--bg-main)',
                    position: 'relative',
                    cursor: 'pointer',
                    transition: 'var(--transition)',
                    border: '1px solid var(--border)'
                }}
            >
                <div style={{
                    width: '20px',
                    height: '20px',
                    borderRadius: '50%',
                    backgroundColor: '#fff',
                    position: 'absolute',
                    top: '2px',
                    left: toggles[key] ? '24px' : '2px',
                    transition: 'var(--transition)',
                    boxShadow: 'var(--shadow-sm)'
                }} />
            </div>
        </div>
    );

    return (
        <div style={{ minHeight: '100vh', background: 'var(--bg-main)', paddingBottom: '120px' }}>
            <header style={{
                padding: '32px 24px',
                background: 'var(--bg-card)',
                borderBottom: '1px solid var(--border)',
                position: 'sticky',
                top: 0,
                zIndex: 10,
                backdropFilter: 'blur(10px)'
            }}>
                <h2 className="page-heading" style={{ margin: 0 }}>Preferences</h2>
            </header>

            <main style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '28px', maxWidth: '600px', margin: '0 auto' }}>

                {/* Profile Section */}
                <Card style={{ padding: '28px', display: 'flex', alignItems: 'center', gap: '20px' }}>
                    <div style={{
                        width: '72px',
                        height: '72px',
                        borderRadius: '24px',
                        border: '3px solid var(--primary-light)',
                        backgroundImage: 'url(https://i.pravatar.cc/150?u=arjun)',
                        backgroundSize: 'cover',
                        boxShadow: 'var(--shadow-md)'
                    }} />
                    <div style={{ flex: 1 }}>
                        <h3 style={{ fontFamily: 'var(--font-heading)', fontWeight: '800', fontSize: '20px', color: 'var(--text-main)', margin: '0 0 4px' }}>Arjun Kumar</h3>
                        <p style={{ color: 'var(--text-light)', margin: '0 0 12px', fontSize: '14px', fontWeight: '500' }}>Executive Plan • Focused</p>
                        <Button variant="glass" size="small" style={{ borderRadius: 'var(--radius-pill)', padding: '6px 16px' }}>Edit Identity</Button>
                    </div>
                    <ChevronRight size={20} color="var(--text-light)" />
                </Card>

                {/* Security & Guardian */}
                <Card style={{ padding: '28px' }}>
                    <div className="flex-between" style={{ marginBottom: '24px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                            <Shield color="var(--primary)" size={20} />
                            <h3 className="section-heading" style={{ margin: 0 }}>Guardian Protocol</h3>
                        </div>
                    </div>

                    <div style={{ marginBottom: '20px', background: 'var(--bg-main)', padding: '16px', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)' }}>
                        <div style={{ fontSize: '11px', fontWeight: '800', color: 'var(--text-light)', textTransform: 'uppercase', marginBottom: '4px' }}>Emergency Contact</div>
                        <div style={{ fontSize: '15px', fontWeight: '700', color: 'var(--text-main)' }}>+91 91234 56789</div>
                    </div>

                    <div style={{ marginBottom: '16px' }}>
                        {renderToggle('Uninstall Protection', 'guardianUninstall', <Lock size={18} />)}
                    </div>
                    <Button variant="secondary" fullWidth size="large">Verify Guardian Connection</Button>
                </Card>

                {/* Behavioral Monitoring */}
                <Card style={{ padding: '28px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '24px' }}>
                        <Brain color="var(--primary)" size={20} />
                        <h3 className="section-heading" style={{ margin: 0 }}>Neural Monitoring</h3>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column' }}>
                        {renderToggle('Ocular Strain Tracking', 'eyeTracking', <User size={18} />)}
                        {renderToggle('Scroll Velocity Audit', 'scrollMonitoring', <LayoutDashboard size={18} />)}
                        {renderToggle('Application Usage', 'appUsage', <CheckSquare size={18} />)}
                    </div>

                    <div style={{ marginTop: '32px' }}>
                        <div className="flex-between" style={{ marginBottom: '16px' }}>
                            <div>
                                <span style={{ fontSize: '14px', fontWeight: '700', color: 'var(--text-main)', display: 'block' }}>Intervention Threshold</span>
                                <span style={{ fontSize: '12px', color: 'var(--text-ghost)', fontWeight: '600' }}>Activities unlock when score reaches this value</span>
                            </div>
                            <span style={{ background: 'var(--primary-light)', color: 'var(--primary)', padding: '6px 14px', borderRadius: 'var(--radius-pill)', fontSize: '13px', fontWeight: '800' }}>{threshold}</span>
                        </div>
                        <div style={{ position: 'relative', height: '6px', background: 'var(--bg-main)', borderRadius: 'var(--radius-pill)' }}>
                            <div style={{ position: 'absolute', top: 0, left: 0, height: '100%', width: `${thresholdPercent}%`, background: 'var(--primary)', borderRadius: 'var(--radius-pill)', transition: 'width 0.2s' }} />
                            <input
                                type="range" min="40" max="100" value={threshold}
                                onChange={(e) => handleThresholdChange(e.target.value)}
                                style={{ position: 'absolute', top: '-8px', left: 0, width: '100%', opacity: 0, cursor: 'pointer', height: '24px' }}
                            />
                            <div style={{ position: 'absolute', top: '50%', left: `${thresholdPercent}%`, transform: 'translate(-50%, -50%)', width: '24px', height: '24px', borderRadius: '50%', backgroundColor: '#FFF', border: '3px solid var(--primary)', boxShadow: 'var(--shadow-md)', cursor: 'pointer', pointerEvents: 'none' }} />
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '8px' }}>
                            <span style={{ fontSize: '11px', color: 'var(--text-ghost)', fontWeight: '700' }}>40 (Sensitive)</span>
                            <span style={{ fontSize: '11px', color: 'var(--text-ghost)', fontWeight: '700' }}>100 (Strict)</span>
                        </div>
                    </div>
                </Card>

                {/* Per-App Time Limits */}
                <Card style={{ padding: '28px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '24px' }}>
                        <Sliders color="var(--primary)" size={20} />
                        <h3 className="section-heading" style={{ margin: 0 }}>App Time Limits</h3>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                        {Object.entries(appLimits).map(([app, limit]) => (
                            <div key={app} className="flex-between" style={{ padding: '14px 16px', background: 'var(--bg-main)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)' }}>
                                <span style={{ fontSize: '15px', fontWeight: '700', color: 'var(--text-main)' }}>{app}</span>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                    <button onClick={() => handleAppLimitChange(app, limit - 5)} style={{ width: '28px', height: '28px', borderRadius: '8px', border: '1px solid var(--border)', background: 'var(--bg-card)', cursor: 'pointer', fontWeight: '800', color: 'var(--text-main)', fontSize: '16px' }}>−</button>
                                    <span style={{ fontSize: '14px', fontWeight: '800', color: 'var(--primary)', minWidth: '52px', textAlign: 'center' }}>{limit} min</span>
                                    <button onClick={() => handleAppLimitChange(app, limit + 5)} style={{ width: '28px', height: '28px', borderRadius: '8px', border: '1px solid var(--border)', background: 'var(--bg-card)', cursor: 'pointer', fontWeight: '800', color: 'var(--text-main)', fontSize: '16px' }}>+</button>
                                </div>
                            </div>
                        ))}
                    </div>
                    <p style={{ fontSize: '12px', color: 'var(--text-ghost)', fontWeight: '600', marginTop: '16px', textAlign: 'center' }}>Intervention triggers when any app exceeds its limit and the addiction score reaches {threshold}</p>
                </Card>

                {/* Audio Engine */}
                <Card style={{ padding: '28px' }}>
                    <div className="flex-between" style={{ marginBottom: '24px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                            <Music color="var(--primary)" size={20} />
                            <h3 className="section-heading" style={{ margin: 0 }}>Sync Spotify</h3>
                        </div>
                        <span style={{ color: 'var(--success)', fontWeight: '800', fontSize: '12px', background: 'var(--success-light)', padding: '4px 10px', borderRadius: 'var(--radius-pill)' }}>ACTIVE</span>
                    </div>
                    <div style={{ display: 'flex', gap: '12px', marginBottom: '24px' }}>
                        {['Deep Focus', 'Ambient', 'Zen'].map((p, i) => (
                            <button key={p} style={{
                                flex: 1,
                                padding: '14px',
                                borderRadius: '16px',
                                border: i === 0 ? '2px solid var(--primary)' : '1px solid var(--border)',
                                background: i === 0 ? 'var(--primary-light)' : 'transparent',
                                color: i === 0 ? 'var(--primary)' : 'var(--text-light)',
                                fontSize: '13px',
                                fontWeight: '700',
                                transition: 'var(--transition)'
                            }}>
                                {p}
                            </button>
                        ))}
                    </div>
                    <Button variant="primary" fullWidth size="large">Refresh Integration</Button>
                </Card>

                {/* Legacy & Privacy */}
                <div style={{ padding: '0 8px' }}>
                    <h3 className="section-heading" style={{ marginBottom: '20px' }}>Advanced Protection</h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                        <div className="flex-between" style={{ padding: '16px', borderRadius: 'var(--radius-md)', background: 'var(--bg-card)', border: '1px solid var(--border)', cursor: 'pointer' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                <Download size={18} color="var(--primary)" />
                                <span style={{ fontSize: '14px', fontWeight: '600', color: 'var(--text-main)' }}>Download Personal Archive</span>
                            </div>
                            <ChevronRight size={16} color="var(--text-light)" />
                        </div>
                        <div className="flex-between" style={{ padding: '16px', borderRadius: 'var(--radius-md)', background: 'hsla(0, 85%, 60%, 0.05)', border: '1px solid hsla(0, 85%, 60%, 0.1)', cursor: 'pointer' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                <AlertTriangle size={18} color="var(--danger)" />
                                <span style={{ fontSize: '14px', fontWeight: '600', color: 'var(--danger)' }}>Terminate Account</span>
                            </div>
                            <ChevronRight size={16} color="var(--danger)" />
                        </div>
                    </div>
                </div>

                <p style={{ textAlign: 'center', color: 'var(--text-light)', fontSize: '12px', fontWeight: '600', marginTop: '20px' }}>
                    DopaBal v2.4.0 • Zero-Knowledge Encryption Active
                </p>

            </main>

            <BottomNav />
        </div >
    );
};

export default Settings;

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import TopNav from '../components/TopNav';
import BottomNav from '../components/BottomNav';
import Card from '../components/Card';
import Button from '../components/Button';
import Input from '../components/Input';
import ProgressBar from '../components/ProgressBar';
import { ArrowLeft, Mic, Target, Plus, CheckCircle2, Trash2, Edit3, Trash } from 'lucide-react';

const GoalManager = () => {
    const navigate = useNavigate();
    const [activeDuration, setActiveDuration] = useState('1 hr');
    const [activeCategory, setActiveCategory] = useState('💼 Work');

    const durations = ['30 min', '1 hr', '2 hrs', 'Custom'];
    const categories = ['📚 Study', '💼 Work', '🏃 Health', '🎨 Creative'];

    const [goals, setGoals] = useState([
        { id: 1, title: 'Finish UI Design Phase', category: '💼 Work', duration: '2 hrs', progress: 60 }
    ]);

    return (
        <div style={{ minHeight: '100vh', background: 'var(--zen-bg)', paddingBottom: '120px' }}>
            <header style={{
                padding: '40px 24px 20px',
                background: 'white',
                borderBottom: '1px solid var(--zen-border)',
                position: 'sticky',
                top: 0,
                zIndex: 10,
                backdropFilter: 'blur(20px)'
            }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '20px', maxWidth: '600px', margin: '0 auto' }}>
                    <button onClick={() => navigate(-1)} style={{ width: '44px', height: '44px', borderRadius: '14px', background: 'var(--zen-bg)', border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-main)' }}>
                        <ArrowLeft size={20} />
                    </button>
                    <div>
                        <h2 className="zen-title" style={{ fontSize: '24px', margin: 0 }}>Strategic Pursuits</h2>
                        <p style={{ margin: 0, fontSize: '13px', color: 'var(--text-ghost)', fontWeight: '600' }}>Define your focus, align your energy.</p>
                    </div>
                </div>
            </header>

            <main style={{ padding: '24px', maxWidth: '600px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '40px' }}>

                {/* 1. Intention Creation */}
                <section>
                    <div className="glass-extreme" style={{ padding: '32px', borderRadius: '32px' }}>
                        <div className="flex-center" style={{ width: '64px', height: '64px', background: 'white', borderRadius: '20px', margin: '0 auto 32px', boxShadow: 'var(--shadow-zen)', color: 'var(--primary)' }}>
                            <Mic size={28} />
                        </div>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                                <label style={{ fontSize: '12px', fontWeight: '800', color: 'var(--text-ghost)', textTransform: 'uppercase', letterSpacing: '1px' }}>Core Intention</label>
                                <input
                                    placeholder="What will you achieve?"
                                    style={{
                                        width: '100%', padding: '16px', borderRadius: '16px', border: '1px solid var(--zen-border)',
                                        background: 'white', fontFamily: 'var(--font-body)', fontSize: '15px'
                                    }}
                                />
                            </div>

                            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                                <label style={{ fontSize: '12px', fontWeight: '800', color: 'var(--text-ghost)', textTransform: 'uppercase', letterSpacing: '1px' }}>Time Allocation</label>
                                <div style={{ display: 'flex', gap: '8px', overflowX: 'auto' }} className="no-scrollbar">
                                    {durations.map(d => (
                                        <button
                                            key={d}
                                            onClick={() => setActiveDuration(d)}
                                            style={{
                                                padding: '8px 20px', borderRadius: 'var(--radius-pill)', whiteSpace: 'nowrap',
                                                background: activeDuration === d ? 'var(--text-main)' : 'white',
                                                color: activeDuration === d ? 'white' : 'var(--text-dim)',
                                                border: '1px solid var(--zen-border)', fontWeight: '700', fontSize: '13px', transition: 'var(--transition)'
                                            }}
                                        >
                                            {d}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <Button variant="primary" fullWidth size="large" style={{ borderRadius: '16px', marginTop: '12px' }}>
                                Commence Pursuit
                            </Button>
                        </div>
                    </div>
                </section>

                {/* 2. Active Pursuits List */}
                <section>
                    <h3 className="section-heading" style={{ marginBottom: '24px', fontSize: '18px' }}>Current Focus</h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                        {goals.map(goal => (
                            <div key={goal.id} className="zen-card" style={{ padding: '28px' }}>
                                <div className="flex-between" style={{ marginBottom: '20px' }}>
                                    <div>
                                        <div style={{ fontSize: '10px', color: 'var(--primary)', fontWeight: '800', textTransform: 'uppercase', marginBottom: '4px' }}>{goal.category}</div>
                                        <h4 style={{ fontSize: '18px', fontWeight: '800', color: 'var(--text-main)', margin: 0 }}>{goal.title}</h4>
                                    </div>
                                    <div style={{ fontSize: '13px', color: 'var(--text-ghost)', fontWeight: '700' }}>{goal.duration}</div>
                                </div>
                                <div style={{ marginBottom: '24px' }}>
                                    <div className="flex-between" style={{ marginBottom: '10px' }}>
                                        <span style={{ fontSize: '12px', fontWeight: '700', color: 'var(--text-dim)' }}>Progression</span>
                                        <span style={{ fontSize: '12px', fontWeight: '800', color: 'var(--primary)' }}>{goal.progress}%</span>
                                    </div>
                                    <ProgressBar progress={goal.progress} height="8px" />
                                </div>
                                <div style={{ display: 'flex', gap: '12px' }}>
                                    <Button variant="success" size="small" style={{ flex: 1, borderRadius: '12px' }}>Complete</Button>
                                    <button style={{ width: '44px', height: '44px', borderRadius: '12px', background: 'var(--zen-bg)', border: 'none', color: 'var(--text-dim)' }}>
                                        <Edit3 size={18} />
                                    </button>
                                    <button style={{ width: '44px', height: '44px', borderRadius: '12px', background: 'var(--zen-bg)', border: 'none', color: 'var(--danger)' }}>
                                        <Trash size={18} />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* 3. Mindful Quote */}
                <footer style={{ textAlign: 'center', padding: '20px 0 40px' }}>
                    <p style={{ fontStyle: 'italic', color: 'var(--text-ghost)', fontSize: '14px', maxWidth: '300px', margin: '0 auto', lineHeight: '1.6' }}>
                        "Simplicity is the ultimate sophistication." — Leonardo da Vinci
                    </p>
                </footer>

            </main>

            <BottomNav />
        </div>
    );
};

export default GoalManager;

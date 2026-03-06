import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Activity, Clock, ShieldAlert, Settings, TrendingDown, BrainCircuit, CheckCircle2, Plus, Sparkles, AlertTriangle, ShieldCheck } from 'lucide-react';
import GuardianOTP from '../components/GuardianOTP';

export default function Dashboard() {
    const navigate = useNavigate();

    // -- Mock Data & Persistent Limits --
    const timeSpent = 85;
    const limitFromStorage = localStorage.getItem('dopamine_limit');
    const timeLimit = limitFromStorage ? parseInt(limitFromStorage) : 120;
    const percentage = (timeSpent / timeLimit) * 100;

    const ringColor = percentage > 90 ? 'var(--color-accent-danger)' :
        percentage > 70 ? 'var(--color-accent-purple)' :
            'var(--color-accent-cyan)';

    // -- To-Do List State & Persistence --
    const [taskInput, setTaskInput] = useState('');
    const [tasks, setTasks] = useState<{ id: number, text: string, done: boolean }[]>(() => {
        const saved = localStorage.getItem('dopamine_tasks');
        return saved ? JSON.parse(saved) : [
            { id: 1, text: 'Review quarterly financial report', done: false },
            { id: 2, text: 'Brainstorm marketing copy', done: false },
            { id: 3, text: 'Read 20 pages of "Deep Work"', done: true }
        ];
    });

    useEffect(() => {
        localStorage.setItem('dopamine_tasks', JSON.stringify(tasks));
    }, [tasks]);

    const handleAddTask = (e: React.FormEvent) => {
        e.preventDefault();
        if (!taskInput.trim()) return;
        setTasks([{ id: Date.now(), text: taskInput, done: false }, ...tasks]);
        setTaskInput('');
    };

    const toggleTask = (id: number) => {
        setTasks(tasks.map(t => t.id === id ? { ...t, done: !t.done } : t));
    };

    // -- Live Metrics Simulation --
    const [scrollVelocity, setScrollVelocity] = useState(0);
    const [appFrequency, setAppFrequency] = useState(0);
    const [context, setContext] = useState<'Rest' | 'Boredom' | 'Stress' | 'Productive'>('Rest');
    const [addictionScore, setAddictionScore] = useState(42);

    useEffect(() => {
        const interval = setInterval(() => {
            // Simulate changing metrics
            const v = Math.floor(Math.random() * 80);
            const f = Math.floor(Math.random() * 30);
            setScrollVelocity(v);
            setAppFrequency(f);

            // Determine context based on simulated inputs
            if (v > 60) setContext('Boredom');
            else if (f > 20) setContext('Stress');
            else if (tasks.filter(t => !t.done).length === 0) setContext('Rest');
            else setContext('Productive');

            // Calculate addiction score (simplified version of the model)
            const score = Math.min(100, Math.floor((v * 0.4) + (f * 0.8) + (percentage * 0.3)));
            setAddictionScore(score);
        }, 3000);
        return () => clearInterval(interval);
    }, [percentage, tasks]);

    // -- Triggers --
    const [isGuardianOpen, setIsGuardianOpen] = useState(false);
    const [pendingAction, setPendingAction] = useState<string | null>(null);

    const triggerIntervention = () => {
        setPendingAction('System Override: Manual Test');
        setIsGuardianOpen(true);
    };

    const handleGuardianVerify = () => {
        if (pendingAction === 'Disable Digital Shield') {
            alert('Shield Disabled (Simulated)');
        } else {
            navigate('/intercept');
        }
        setIsGuardianOpen(false); // Close GuardianOTP after verification
    };

    const handleDisableShield = () => {
        setPendingAction('Disable Digital Shield');
        setIsGuardianOpen(true);
    };

    return (
        <div className="app-container animate-fade-in" style={{ paddingTop: '2rem', paddingBottom: '4rem' }}>

            {/* Header */}
            <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <div>
                    <h2 style={{ margin: 0, fontSize: '2rem' }}>Dashboard</h2>
                    <p style={{ color: 'var(--color-text-secondary)', margin: 0, fontSize: '1rem' }}>Welcome back to your center of focus.</p>
                </div>
                <button className="btn btn-secondary" style={{ padding: '0.5rem', borderRadius: '50%' }}>
                    <Settings size={20} color="var(--color-text-primary)" />
                </button>
            </header>

            {/* Row 1: Tracking Ring & Highlights */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1.5rem', marginBottom: '1.5rem' }}>

                {/* Main Status Ring */}
                <div className="glass-panel" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '2rem' }}>
                    <h3 style={{ alignSelf: 'flex-start', margin: '0 0 1rem 0', fontSize: '1.2rem', color: 'var(--color-text-primary)' }}>Daily Allowance</h3>
                    <div style={{ position: 'relative', width: '180px', height: '180px', marginBottom: '1.5rem' }}>
                        <svg width="180" height="180" viewBox="0 0 200 200">
                            <circle cx="100" cy="100" r="90" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="12" />
                            <circle
                                cx="100" cy="100" r="90"
                                fill="none"
                                stroke={ringColor}
                                strokeWidth="12"
                                strokeLinecap="round"
                                strokeDasharray={`${(percentage / 100) * 565} 565`}
                                style={{ transform: 'rotate(-90deg)', transformOrigin: '50% 50%', transition: 'stroke-dasharray 1.5s cubic-bezier(0.4, 0, 0.2, 1)' }}
                            />
                        </svg>
                        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                            <span style={{ fontSize: '2.5rem', fontWeight: 800, color: 'var(--color-text-primary)', lineHeight: 1 }}>{timeSpent}m</span>
                            <span style={{ fontSize: '0.875rem', color: 'var(--color-text-secondary)', marginTop: '0.25rem' }}>/ {timeLimit}m consumed</span>
                        </div>
                    </div>

                    <div style={{ textAlign: 'center', width: '100%', padding: '0.5rem 1rem', background: 'rgba(0,0,0,0.2)', borderRadius: '12px' }}>
                        <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem', margin: 0 }}>
                            You have <strong style={{ color: ringColor }}>{timeLimit - timeSpent} min</strong> remaining.
                        </p>
                    </div>
                </div>

                {/* Info Cards Column */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    {/* Prediction Analysis Card */}
                    <div className="glass-panel" style={{ padding: '1.5rem', flex: 1, display: 'flex', flexDirection: 'column', border: '1px solid rgba(157, 78, 221, 0.2)' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
                            <div style={{ padding: '0.5rem', background: 'rgba(157, 78, 221, 0.1)', borderRadius: '8px' }}>
                                <BrainCircuit size={20} color="var(--color-accent-purple)" />
                            </div>
                            <h3 style={{ margin: 0, fontSize: '1.1rem', color: 'var(--color-text-primary)' }}>AI Prediction Analysis</h3>
                        </div>

                        <p style={{ margin: '0 0 1rem 0', color: 'var(--color-text-secondary)', fontSize: '0.9rem', lineHeight: 1.5 }}>
                            Based on your morning biometric reading and app usage velocity, you have a <strong style={{ color: 'var(--color-accent-danger)' }}>high probability (84%)</strong> of dopamine fatigue by 3:00 PM.
                        </p>

                        <div style={{ marginTop: 'auto', padding: '1rem', background: 'rgba(255,255,255,0.03)', borderRadius: '8px', borderLeft: '3px solid var(--color-accent-cyan)' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                                <Sparkles size={16} color="var(--color-accent-cyan)" />
                                <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--color-text-primary)' }}>Recommended Action</span>
                            </div>
                            <span style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)' }}>Switch to a deep work task immediately to stabilize dopamine baselines for the next 90 minutes.</span>
                        </div>
                    </div>

                    {/* Quick Stats Grid */}
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                        <div className="glass-panel" style={{ padding: '1rem', borderTop: context === 'Boredom' ? '2px solid var(--color-accent-danger)' : 'none' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                                <TrendingDown size={18} color="var(--color-accent-cyan)" />
                                {context === 'Boredom' && <span className="status-badge danger" style={{ fontSize: '0.6rem' }}>DOOMSCROLL</span>}
                            </div>
                            <h4 style={{ margin: 0, fontSize: '0.8rem', color: 'var(--color-text-secondary)', fontWeight: 500 }}>Live Scroll Vel.</h4>
                            <p style={{ margin: '0.25rem 0 0 0', fontSize: '1.1rem', fontWeight: 700 }}>{scrollVelocity} px/s</p>
                        </div>
                        <div className="glass-panel" style={{ padding: '1rem' }}>
                            <div style={{ marginBottom: '0.5rem' }}><Clock size={18} color="var(--color-accent-purple)" /></div>
                            <h4 style={{ margin: 0, fontSize: '0.8rem', color: 'var(--color-text-secondary)', fontWeight: 500 }}>App Frequency</h4>
                            <p style={{ margin: '0.25rem 0 0 0', fontSize: '1.1rem', fontWeight: 700 }}>{appFrequency} / hr</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Live Telemetry Bar */}
            <div className="glass-panel" style={{ display: 'flex', gap: '2rem', padding: '1rem 1.5rem', marginBottom: '1.5rem', background: 'rgba(0,0,0,0.3)', border: '1px solid rgba(255,255,255,0.05)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: addictionScore > 75 ? 'var(--color-accent-danger)' : 'var(--color-accent-success)', boxShadow: '0 0 10px currentColor' }}></div>
                    <span style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--color-text-secondary)', textTransform: 'uppercase' }}>System_State:</span>
                    <span style={{ fontSize: '0.9rem', fontWeight: 700, color: context === 'Stress' || context === 'Boredom' ? 'var(--color-accent-danger)' : 'var(--color-accent-cyan)' }}>{context.toUpperCase()}</span>
                </div>
                <div style={{ flex: 1, display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <span style={{ fontSize: '0.8rem', color: 'var(--color-text-secondary)' }}>ADDICTION_PROBABILITY</span>
                    <div style={{ flex: 1, height: '4px', background: 'rgba(255,255,255,0.05)', borderRadius: '2px', overflow: 'hidden' }}>
                        <div style={{ width: `${addictionScore}%`, height: '100%', background: `linear-gradient(90deg, var(--color-accent-cyan), ${addictionScore > 70 ? 'var(--color-accent-danger)' : 'var(--color-accent-purple)'})`, transition: 'width 2s ease-out' }}></div>
                    </div>
                    <span style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--color-text-primary)', width: '40px' }}>{addictionScore}%</span>
                </div>
            </div>

            {/* Row 2: To-Do List & Status */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1.5rem' }}>

                {/* Productive To-Do List */}
                <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', height: '100%' }}>
                    <h3 style={{ margin: '0 0 1rem 0', fontSize: '1.2rem', color: 'var(--color-text-primary)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        Focus Tasks
                        <span style={{ fontSize: '0.8rem', padding: '0.2rem 0.6rem', background: 'rgba(102,252,241,0.1)', color: 'var(--color-accent-cyan)', borderRadius: '12px' }}>
                            {tasks.filter(t => t.done).length} / {tasks.length}
                        </span>
                    </h3>

                    <form onSubmit={handleAddTask} style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.5rem' }}>
                        <input
                            type="text"
                            className="input-field"
                            placeholder="What productive task will you do?"
                            value={taskInput}
                            onChange={(e) => setTaskInput(e.target.value)}
                            style={{ flex: 1, padding: '0.75rem', margin: 0 }}
                        />
                        <button type="submit" className="btn btn-primary" style={{ padding: '0 1rem', width: 'auto' }}>
                            <Plus size={20} />
                        </button>
                    </form>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', overflowY: 'auto', maxHeight: '250px', paddingRight: '0.5rem' }}>
                        {tasks.length === 0 ? (
                            <p style={{ textAlign: 'center', color: 'var(--color-text-secondary)', fontSize: '0.9rem', padding: '2rem 0' }}>No tasks assigned. Set an objective.</p>
                        ) : tasks.map((task) => (
                            <div
                                key={task.id}
                                onClick={() => toggleTask(task.id)}
                                style={{
                                    display: 'flex', alignItems: 'center', gap: '1rem', padding: '1rem',
                                    background: task.done ? 'rgba(0,0,0,0.3)' : 'var(--color-bg-base)',
                                    border: `1px solid ${task.done ? 'rgba(255,255,255,0.02)' : 'rgba(255,255,255,0.05)'}`,
                                    borderRadius: '12px', cursor: 'pointer', transition: 'all 0.2s',
                                    opacity: task.done ? 0.6 : 1
                                }}
                            >
                                <CheckCircle2
                                    size={20}
                                    color={task.done ? 'var(--color-accent-success)' : 'rgba(255,255,255,0.2)'}
                                    style={{ flexShrink: 0 }}
                                />
                                <span style={{ flex: 1, textDecoration: task.done ? 'line-through' : 'none', color: task.done ? 'var(--color-text-secondary)' : 'var(--color-text-primary)' }}>
                                    {task.text}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Status Column */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>

                    {/* Background Analyzer Status */}
                    <div className="glass-panel" style={{ padding: '1.5rem', borderLeft: '4px solid var(--color-accent-success)' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem' }}>
                            <Activity size={18} color="var(--color-accent-success)" />
                            <span style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--color-accent-success)' }}>Shield Active: Analyzing Content</span>
                        </div>
                        <p style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)', margin: 0 }}>
                            Monitoring network traffic and screen patterns. Ready to execute visual, chemical, or logical interventions based on distraction levels.
                        </p>
                    </div>

                    {/* Development tool to simulate the background trigger */}
                    <div className="glass-panel" style={{ padding: '1.5rem', marginTop: 'auto', background: 'rgba(255, 0, 50, 0.05)', border: '1px dashed rgba(255, 0, 50, 0.3)' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
                            <AlertTriangle size={16} color="var(--color-accent-danger)" />
                            <span style={{ fontSize: '0.8rem', color: 'var(--color-text-secondary)', textTransform: 'uppercase', letterSpacing: '1px' }}>Developer Tools</span>
                        </div>
                        <p style={{ color: 'var(--color-text-primary)', fontSize: '0.9rem', marginBottom: '1rem' }}>
                            Force trigger the intervention funnel to test visual alignment checks.
                        </p>
                        <div style={{ display: 'flex', gap: '1rem' }}>
                            <button className="btn btn-secondary" style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', background: 'rgba(255,255,255,0.05)', color: '#fff' }} onClick={handleDisableShield}>
                                <ShieldCheck size={18} /> Disable Shield
                            </button>
                            <button className="btn" style={{ flex: 1, background: 'var(--color-accent-danger)', color: 'white' }} onClick={triggerIntervention}>
                                <ShieldAlert size={18} /> Simulate Distraction
                            </button>
                        </div>
                    </div>

                </div>
            </div>

            <GuardianOTP
                isOpen={isGuardianOpen}
                onClose={() => setIsGuardianOpen(false)}
                onVerify={handleGuardianVerify}
                actionLabel={pendingAction || ''}
            />

        </div>
    );
}

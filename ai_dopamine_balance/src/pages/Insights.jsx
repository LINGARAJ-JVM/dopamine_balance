import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import BottomNav from '../components/BottomNav';
import Card from '../components/Card';
import {
    Chart as ChartJS, CategoryScale, LinearScale, BarElement,
    PointElement, LineElement, ArcElement, Title, Tooltip, Legend, Filler,
} from 'chart.js';
import { Bar, Line } from 'react-chartjs-2';
import { ArrowLeft, Calendar, TrendingUp, TrendingDown, Brain, Flame } from 'lucide-react';
import AuthService from '../services/AuthService';
import addictionManager from '../services/AddictionManager';

ChartJS.register(CategoryScale, LinearScale, BarElement, PointElement, LineElement, ArcElement, Title, Tooltip, Legend, Filler);

const Insights = () => {
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState('Week');
    const [history, setHistory] = useState([]);
    const [xp, setXP] = useState({ total: 0, level: 1, sessions: 0 });
    const tabs = ['Day', 'Week', 'Month'];

    useEffect(() => {
        // Record current score into history on page load
        const score = addictionManager.calculateScore();
        if (score > 0) AuthService.recordScore(score);

        setHistory(AuthService.getScoreHistory());
        setXP(AuthService.getXP());
    }, []);

    const labels = history.map(h => h.day);
    const scores = history.map(h => h.score);
    const maxScore = Math.max(...scores, 1);
    const avgScore = scores.length ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length) : 0;
    const trend = scores.length >= 2 ? scores[scores.length - 1] - scores[scores.length - 2] : 0;

    const lineData = {
        labels,
        datasets: [{
            label: 'Addiction Score',
            data: scores,
            borderColor: 'hsla(215, 85%, 50%, 1)',
            backgroundColor: 'hsla(215, 85%, 50%, 0.08)',
            fill: true, tension: 0.4, pointRadius: 5,
            pointBackgroundColor: 'hsla(215, 85%, 50%, 1)',
            pointBorderColor: 'white', pointBorderWidth: 2,
            borderWidth: 3
        }]
    };

    const barData = {
        labels,
        datasets: [{
            label: 'Score',
            data: scores,
            backgroundColor: scores.map(s =>
                s >= 80 ? 'hsla(0,80%,60%,0.7)' : s >= 50 ? 'hsla(35,90%,55%,0.7)' : 'hsla(155,55%,45%,0.7)'
            ),
            borderRadius: 8,
        }]
    };

    const chartOptions = (max) => ({
        responsive: true, maintainAspectRatio: false,
        plugins: {
            legend: { display: false }, tooltip: {
                callbacks: {
                    label: (ctx) => ` Score: ${ctx.raw} / ${addictionManager.addictionThreshold}`
                }
            }
        },
        scales: {
            y: { max: Math.max(max + 10, addictionManager.addictionThreshold + 10), min: 0, grid: { color: 'rgba(0,0,0,0.04)' }, ticks: { font: { weight: '600', size: 11 }, color: 'var(--text-ghost)' } },
            x: { grid: { display: false }, ticks: { font: { weight: '700', size: 11 }, color: 'var(--text-ghost)' } }
        }
    });

    const auditMetrics = [
        { label: 'Avg Score', value: `${avgScore}`, trend: trend > 0 ? `+${trend}` : `${trend}`, up: trend > 0 },
        { label: 'Total Sessions', value: `${xp.sessions}`, trend: `${xp.sessions > 0 ? '+' + xp.sessions : '0'}`, up: true },
        { label: 'Wellness XP', value: `${xp.total}`, trend: `Lv. ${xp.level}`, up: true },
    ];

    return (
        <div style={{ minHeight: '100vh', background: 'var(--zen-bg)', paddingBottom: '120px' }}>
            <header style={{ padding: '32px 24px 20px', background: 'white', borderBottom: '1px solid var(--zen-border)', position: 'sticky', top: 0, zIndex: 10, backdropFilter: 'blur(20px)' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', maxWidth: '600px', margin: '0 auto' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                        <button onClick={() => navigate(-1)} style={{ width: '44px', height: '44px', borderRadius: '14px', background: 'var(--zen-bg)', border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-main)', cursor: 'pointer' }}>
                            <ArrowLeft size={20} />
                        </button>
                        <h2 className="zen-title" style={{ fontSize: '24px', margin: 0 }}>Performance Audit</h2>
                    </div>
                    <button style={{ width: '44px', height: '44px', borderRadius: '14px', background: 'var(--zen-bg)', border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-ghost)', cursor: 'pointer' }}>
                        <Calendar size={20} />
                    </button>
                </div>
            </header>

            <main style={{ padding: '24px', maxWidth: '600px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '28px' }}>

                {/* Tab switcher */}
                <div style={{ display: 'flex', background: 'white', borderRadius: '16px', padding: '6px', border: '1px solid var(--zen-border)' }}>
                    {tabs.map(tab => (
                        <button key={tab} onClick={() => setActiveTab(tab)} style={{
                            flex: 1, padding: '12px', borderRadius: '12px', border: 'none',
                            background: activeTab === tab ? 'var(--text-main)' : 'transparent',
                            color: activeTab === tab ? 'white' : 'var(--text-ghost)',
                            fontWeight: '700', fontSize: '13px', cursor: 'pointer', transition: 'var(--transition)'
                        }}>{tab}</button>
                    ))}
                </div>

                {/* Score history: Line chart */}
                <div className="glass-extreme" style={{ padding: '28px', borderRadius: '32px' }}>
                    <div className="flex-between" style={{ marginBottom: '24px' }}>
                        <div>
                            <h3 style={{ fontSize: '18px', fontWeight: '800', color: 'var(--text-main)', marginBottom: '4px' }}>7-Day Addiction Score</h3>
                            <p style={{ fontSize: '13px', color: 'var(--text-ghost)', fontWeight: '600' }}>
                                Threshold: <strong style={{ color: 'var(--primary)' }}>{addictionManager.addictionThreshold}</strong> · Higher = higher risk
                            </p>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontWeight: '800', fontSize: '15px', color: trend <= 0 ? 'var(--success)' : 'var(--danger)' }}>
                            {trend <= 0 ? <TrendingDown size={16} /> : <TrendingUp size={16} />}
                            {trend > 0 ? `+${trend}` : trend}
                        </div>
                    </div>
                    <div style={{ height: '200px' }}>
                        {scores.some(s => s > 0)
                            ? <Line data={lineData} options={chartOptions(maxScore)} />
                            : <div style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-ghost)', fontSize: '13px', fontWeight: '600' }}>
                                No data yet — scores will appear after your first intervention session
                            </div>}
                    </div>
                </div>

                {/* Bar chart */}
                <div className="glass-extreme" style={{ padding: '28px', borderRadius: '32px' }}>
                    <h3 style={{ fontSize: '16px', fontWeight: '800', color: 'var(--text-main)', marginBottom: '20px' }}>Score Breakdown</h3>
                    <div style={{ height: '160px' }}>
                        {scores.some(s => s > 0)
                            ? <Bar data={barData} options={{ ...chartOptions(maxScore), plugins: { legend: { display: false } } }} />
                            : <div style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-ghost)', fontSize: '13px' }}>Start using the app to build your chart</div>}
                    </div>
                </div>

                {/* Audit metrics */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '14px' }}>
                    {auditMetrics.map((m, idx) => (
                        <div key={idx} className="zen-card" style={{ padding: '20px 16px' }}>
                            <div style={{ fontSize: '10px', fontWeight: '800', color: 'var(--text-ghost)', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '10px' }}>{m.label}</div>
                            <div style={{ fontSize: '22px', fontWeight: '800', color: 'var(--text-main)', marginBottom: '4px' }}>{m.value}</div>
                            <div style={{ fontSize: '11px', fontWeight: '800', color: m.up ? 'var(--success)' : 'var(--danger)' }}>{m.trend}</div>
                        </div>
                    ))}
                </div>

                {/* AI Recommendation */}
                <div style={{ background: 'var(--primary)', padding: '28px', borderRadius: '28px', color: 'white', display: 'flex', flexDirection: 'column', gap: '16px', boxShadow: 'var(--shadow-focus)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <div className="flex-center" style={{ width: '40px', height: '40px', background: 'rgba(255,255,255,0.2)', borderRadius: '12px' }}>
                            <Brain size={20} />
                        </div>
                        <h4 style={{ margin: 0, fontSize: '16px', fontWeight: '800' }}>AI Neural Audit</h4>
                    </div>
                    <p style={{ margin: 0, fontSize: '14px', lineHeight: '1.7', opacity: 0.9, fontWeight: '500' }}>
                        {avgScore >= 80
                            ? `"Your average score (${avgScore}) is at the danger threshold. Consider reducing Instagram/YouTube usage — the biggest score drivers."`
                            : avgScore >= 50
                                ? `"Your average score (${avgScore}) is moderate. Keep completing therapeutic sessions to lower your baseline dopamine dependency."`
                                : `"Your average score (${avgScore}) is healthy. You've completed ${xp.sessions} therapeutic sessions — keep the streak going!"`}
                    </p>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '13px', fontWeight: '700', opacity: 0.8 }}>
                        <Flame size={14} />
                        {xp.sessions} session{xp.sessions !== 1 ? 's' : ''} completed · {xp.total} XP earned
                    </div>
                </div>

            </main>
            <BottomNav />
        </div>
    );
};

export default Insights;

import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, XCircle, RotateCcw, Clock } from 'lucide-react';
import Button from '../../components/Button';
import ProgressBar from '../../components/ProgressBar';

// 5 real visual pattern puzzles: look at the 3x3 grid, select the missing piece
const PUZZLES = [
    {
        grid: ['🔴', '🔵', '🔴', '🔵', '🔴', '🔵', '🔴', '🔵', '?'],
        options: ['🔴', '🟢', '🟡', '⚫'],
        answer: '🔴',
        hint: 'Alternating red-blue pattern'
    },
    {
        grid: ['⬛', '⬜', '⬛', '⬜', '⬛', '⬜', '⬛', '⬜', '?'],
        options: ['⬛', '🔵', '🟡', '🔴'],
        answer: '⬛',
        hint: 'Black-white checkerboard'
    },
    {
        grid: ['1️⃣', '2️⃣', '3️⃣', '2️⃣', '3️⃣', '4️⃣', '3️⃣', '4️⃣', '?'],
        options: ['4️⃣', '5️⃣', '6️⃣', '2️⃣'],
        answer: '5️⃣',
        hint: 'Each row increments by 1'
    },
    {
        grid: ['🌙', '⭐', '🌙', '⭐', '🌙', '⭐', '🌙', '⭐', '?'],
        options: ['🌙', '⭐', '☀️', '🌍'],
        answer: '🌙',
        hint: 'Moon-star alternating'
    },
    {
        grid: ['🔺', '🔺', '🔷', '🔺', '🔷', '🔷', '🔷', '🔷', '?'],
        options: ['🔺', '🔷', '🟥', '🟦'],
        answer: '🔷',
        hint: 'Triangles decrease, diamonds increase'
    },
];

const TIME_LIMIT = 90; // seconds per puzzle

const Puzzle = () => {
    const navigate = useNavigate();
    const [puzzleIdx, setPuzzleIdx] = useState(0);
    const [selected, setSelected] = useState(null);
    const [revealed, setRevealed] = useState(false);
    const [score, setScore] = useState(0);
    const [timeLeft, setTimeLeft] = useState(TIME_LIMIT);
    const [done, setDone] = useState(false);

    const puzzle = PUZZLES[puzzleIdx];
    const isCorrect = selected === puzzle.answer;

    // Countdown timer
    useEffect(() => {
        if (done || revealed) return;
        if (timeLeft <= 0) { handleReveal(); return; }
        const t = setTimeout(() => setTimeLeft(p => p - 1), 1000);
        return () => clearTimeout(t);
    }, [timeLeft, done, revealed]);

    const handleReveal = useCallback(() => {
        setRevealed(true);
        if (selected === puzzle.answer) setScore(s => s + 1);
    }, [selected, puzzle.answer]);

    const handleNext = () => {
        if (puzzleIdx < PUZZLES.length - 1) {
            setPuzzleIdx(i => i + 1);
            setSelected(null);
            setRevealed(false);
            setTimeLeft(TIME_LIMIT);
        } else {
            setDone(true);
        }
    };

    if (done) {
        return (
            <div style={{ minHeight: '100vh', background: 'var(--bg-main)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '32px' }}>
                <div style={{ textAlign: 'center', maxWidth: '360px' }}>
                    <div style={{ fontSize: '64px', marginBottom: '20px' }}>🧩</div>
                    <h2 style={{ fontSize: '28px', fontWeight: '800', color: 'var(--text-main)', margin: '0 0 8px' }}>Puzzle Complete!</h2>
                    <p style={{ fontSize: '16px', color: 'var(--text-light)', fontWeight: '600', margin: '0 0 32px' }}>
                        You solved <strong style={{ color: 'var(--primary)' }}>{score}/{PUZZLES.length}</strong> puzzles correctly
                    </p>
                    <div style={{ background: 'var(--primary-light)', borderRadius: '24px', padding: '20px', marginBottom: '24px' }}>
                        <div style={{ fontSize: '32px', fontWeight: '800', color: 'var(--primary)' }}>{Math.round((score / PUZZLES.length) * 100)}%</div>
                        <div style={{ fontSize: '13px', fontWeight: '700', color: 'var(--primary)', opacity: 0.8 }}>Accuracy</div>
                    </div>
                    <Button variant="primary" fullWidth size="large" onClick={() => navigate('/completion', { state: { activity: 'Puzzle Challenge', duration: PUZZLES.length * TIME_LIMIT, score: `${score}/${PUZZLES.length}` } })}>
                        Finish Session
                    </Button>
                </div>
            </div>
        );
    }

    return (
        <div style={{ minHeight: '100vh', background: 'var(--bg-main)', display: 'flex', flexDirection: 'column', padding: '32px 24px', position: 'relative' }}>
            {/* Ambient glow */}
            <div style={{ position: 'absolute', top: '-10%', right: '-10%', width: '300px', height: '300px', background: 'var(--primary-light)', filter: 'blur(100px)', opacity: 0.15, borderRadius: '50%', zIndex: 0 }} />

            <header style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '32px', position: 'relative', zIndex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                    <button onClick={() => navigate(-1)} style={{ width: '40px', height: '40px', borderRadius: '12px', background: 'var(--bg-card)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-main)', border: '1px solid var(--border)' }}>
                        <ArrowLeft size={20} />
                    </button>
                    <div>
                        <h2 style={{ fontSize: '18px', fontWeight: '800', color: 'var(--text-main)', margin: 0 }}>Puzzle Challenge</h2>
                        <p style={{ margin: 0, fontSize: '12px', color: 'var(--text-ghost)', fontWeight: '600' }}>Puzzle {puzzleIdx + 1} of {PUZZLES.length}</p>
                    </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', background: timeLeft <= 20 ? 'hsla(0,85%,60%,0.1)' : 'var(--primary-light)', padding: '8px 16px', borderRadius: 'var(--radius-pill)', color: timeLeft <= 20 ? 'var(--danger)' : 'var(--primary)', fontWeight: '800', fontSize: '15px', transition: 'all 0.3s' }}>
                    <Clock size={16} />
                    {timeLeft}s
                </div>
            </header>

            {/* Progress */}
            <div style={{ marginBottom: '28px', position: 'relative', zIndex: 1 }}>
                <ProgressBar progress={((puzzleIdx) / PUZZLES.length) * 100} height="6px" />
            </div>

            <main style={{ maxWidth: '440px', margin: '0 auto', width: '100%', display: 'flex', flexDirection: 'column', gap: '28px', position: 'relative', zIndex: 1 }}>
                {/* Hint */}
                <div style={{ background: 'var(--primary-light)', borderRadius: '16px', padding: '14px 20px', textAlign: 'center' }}>
                    <p style={{ margin: 0, fontSize: '13px', fontWeight: '700', color: 'var(--primary)' }}>
                        🧠 Find the missing piece to complete the pattern
                    </p>
                </div>

                {/* Puzzle Grid */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '8px' }}>
                    {puzzle.grid.map((cell, i) => (
                        <div key={i} style={{
                            aspectRatio: '1',
                            background: cell === '?' ? 'var(--bg-main)' : 'var(--bg-card)',
                            border: cell === '?' ? '2px dashed var(--primary)' : '1px solid var(--border)',
                            borderRadius: '16px',
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            fontSize: '28px', transition: 'all 0.2s'
                        }}>
                            {cell === '?' && revealed
                                ? <span style={{ fontSize: '28px' }}>{puzzle.answer}</span>
                                : cell}
                        </div>
                    ))}
                </div>

                {/* Answer Options */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                    {puzzle.options.map(opt => {
                        const isSelected = selected === opt;
                        const isRight = revealed && opt === puzzle.answer;
                        const isWrong = revealed && isSelected && opt !== puzzle.answer;
                        return (
                            <div key={opt} onClick={() => !revealed && setSelected(opt)} style={{
                                background: isRight ? 'var(--success-light)' : isWrong ? 'hsla(0,85%,60%,0.1)' : isSelected ? 'var(--primary-light)' : 'var(--bg-card)',
                                border: `2px solid ${isRight ? 'var(--success)' : isWrong ? 'var(--danger)' : isSelected ? 'var(--primary)' : 'var(--border)'}`,
                                borderRadius: '20px', padding: '20px',
                                textAlign: 'center', fontSize: '32px',
                                cursor: revealed ? 'default' : 'pointer',
                                transition: 'all 0.2s', position: 'relative'
                            }}>
                                {opt}
                                {isRight && <CheckCircle2 size={16} color="var(--success)" style={{ position: 'absolute', top: '8px', right: '8px' }} />}
                                {isWrong && <XCircle size={16} color="var(--danger)" style={{ position: 'absolute', top: '8px', right: '8px' }} />}
                            </div>
                        );
                    })}
                </div>

                {/* Hint after reveal */}
                {revealed && (
                    <div style={{ background: isCorrect ? 'var(--success-light)' : 'hsla(0,85%,60%,0.08)', borderRadius: '16px', padding: '14px 20px', textAlign: 'center', border: `1px solid ${isCorrect ? 'var(--success)' : 'var(--danger)'}` }}>
                        <p style={{ margin: 0, fontSize: '13px', fontWeight: '700', color: isCorrect ? 'var(--success)' : 'var(--danger)' }}>
                            {isCorrect ? '✅ Correct! ' : '❌ Not quite. '}<span style={{ color: 'var(--text-main)' }}>{puzzle.hint}</span>
                        </p>
                    </div>
                )}

                {/* Action buttons */}
                <div style={{ display: 'flex', gap: '12px' }}>
                    {!revealed ? (
                        <Button variant="primary" fullWidth size="large" onClick={handleReveal} style={{ opacity: selected ? 1 : 0.5 }}>
                            Confirm Answer
                        </Button>
                    ) : (
                        <Button variant="primary" fullWidth size="large" onClick={handleNext}>
                            {puzzleIdx < PUZZLES.length - 1 ? 'Next Puzzle →' : 'Finish Session'}
                        </Button>
                    )}
                </div>
            </main>
        </div>
    );
};

export default Puzzle;

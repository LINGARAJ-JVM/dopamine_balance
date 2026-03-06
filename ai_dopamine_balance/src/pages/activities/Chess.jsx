import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Clock, Lightbulb, CheckCircle2, Brain } from 'lucide-react';
import Button from '../../components/Button';
import Card from '../../components/Card';

// A real tactical position: White Knight on d5, Black pawn on e7. Objective: Knight to f6.
// Simplified: user must click the highlighted target square to "solve"
const INITIAL_TIME = 120; // 2 minutes

// Pre-loaded tactical position: pieces as { square: emoji }
const PIECES = {
    28: { piece: '♞', color: 'white', label: 'Your Knight' },  // d5
    35: { piece: '♟', color: 'black', label: '' },              // e5 enemy pawn
    12: { piece: '♜', color: 'black', label: '' },              // e3 enemy rook
};
// Valid target squares for the knight move from d5 (index 28): 
// In 8x8 indexing: +2 rows +1 col, +2 rows -1 col, -2 rows +1 col, -2 rows -1 col etc.
const VALID_MOVES = [13, 43, 22, 34]; // f6, b6, c3, f4
const BEST_MOVE = 13; // f6 — fork!

const Chess = () => {
    const navigate = useNavigate();
    const [timeLeft, setTimeLeft] = useState(INITIAL_TIME);
    const [selected, setSelected] = useState(null);   // which piece square is selected
    const [attempt, setAttempt] = useState(null);   // which target square was clicked
    const [solved, setSolved] = useState(false);
    const [failed, setFailed] = useState(false);
    const [showHint, setShowHint] = useState(false);
    const board = Array(64).fill(null);

    // Countdown timer
    useEffect(() => {
        if (solved || failed) return;
        if (timeLeft <= 0) { setFailed(true); return; }
        const t = setTimeout(() => setTimeLeft(p => p - 1), 1000);
        return () => clearTimeout(t);
    }, [timeLeft, solved, failed]);

    const handleSquareClick = useCallback((i) => {
        if (solved || failed) return;
        if (PIECES[i] && PIECES[i].color === 'white') {
            setSelected(i); setAttempt(null); return;
        }
        if (selected !== null && VALID_MOVES.includes(i)) {
            setAttempt(i);
            if (i === BEST_MOVE) setTimeout(() => setSolved(true), 500);
            else setTimeout(() => { setAttempt(null); }, 1000);
        }
    }, [selected, solved, failed]);

    const mins = String(Math.floor(timeLeft / 60)).padStart(2, '0');
    const secs = String(timeLeft % 60).padStart(2, '0');
    const timeColor = timeLeft <= 30 ? 'var(--danger)' : 'var(--primary)';
    const elapsed = INITIAL_TIME - timeLeft;

    if (solved || failed) {
        return (
            <div style={{ minHeight: '100vh', background: 'var(--bg-main)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '32px' }}>
                <div style={{ textAlign: 'center', maxWidth: '360px' }}>
                    <div style={{ fontSize: '64px', marginBottom: '20px' }}>{solved ? '♟️' : '⏰'}</div>
                    <h2 style={{ fontSize: '28px', fontWeight: '800', color: 'var(--text-main)', margin: '0 0 8px' }}>
                        {solved ? 'Knight Fork!' : 'Time\'s Up'}
                    </h2>
                    <p style={{ fontSize: '15px', color: 'var(--text-light)', fontWeight: '600', marginBottom: '28px' }}>
                        {solved ? `Solved in ${Math.floor(elapsed / 60)}:${String(elapsed % 60).padStart(2, '0')} — excellent tactical vision` : 'The knight fork on f6 was the winning move'}
                    </p>
                    <Button variant="primary" fullWidth size="large"
                        onClick={() => navigate('/completion', { state: { activity: 'Chess Tactics', duration: elapsed, score: solved ? 'Solved' : 'Time Out' } })}>
                        Finish Session
                    </Button>
                </div>
            </div>
        );
    }

    return (
        <div style={{ minHeight: '100vh', background: 'var(--bg-main)', display: 'flex', flexDirection: 'column', padding: '32px 24px', position: 'relative', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', top: '-10%', right: '-10%', width: '300px', height: '300px', background: 'var(--primary-light)', filter: 'blur(100px)', opacity: 0.15, borderRadius: '50%', zIndex: 0 }} />

            <header style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '24px', position: 'relative', zIndex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                    <button onClick={() => navigate(-1)} style={{ width: '40px', height: '40px', borderRadius: '12px', background: 'var(--bg-card)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-main)', border: '1px solid var(--border)' }}>
                        <ArrowLeft size={20} />
                    </button>
                    <h2 style={{ fontSize: '18px', fontWeight: '800', color: 'var(--text-main)', margin: 0 }}>Cognitive Calibration</h2>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', background: timeLeft <= 30 ? 'hsla(0,85%,60%,0.1)' : 'var(--primary-light)', padding: '8px 16px', borderRadius: 'var(--radius-pill)', color: timeColor, fontWeight: '800', fontSize: '15px', transition: 'all 0.3s' }}>
                    <Clock size={16} />
                    {mins}:{secs}
                </div>
            </header>

            <main style={{ maxWidth: '440px', margin: '0 auto', width: '100%', display: 'flex', flexDirection: 'column', gap: '20px', position: 'relative', zIndex: 1 }}>
                <Card style={{ padding: '16px 20px', background: 'var(--bg-card)', border: '1px solid var(--border)', display: 'flex', gap: '14px', alignItems: 'center' }}>
                    <div className="flex-center" style={{ width: '44px', height: '44px', background: 'var(--primary-light)', color: 'var(--primary)', borderRadius: '14px', flexShrink: 0 }}>
                        <Brain size={22} />
                    </div>
                    <div>
                        <h4 style={{ fontSize: '14px', fontWeight: '800', color: 'var(--text-main)', margin: '0 0 2px' }}>Tactical Objective</h4>
                        <p style={{ fontSize: '13px', color: 'var(--text-light)', margin: 0, fontWeight: '500' }}>
                            {selected !== null ? 'Click a target square — find the knight fork!' : 'Click the White Knight (♞) to select it, then find the best move'}
                        </p>
                    </div>
                </Card>

                {showHint && (
                    <div style={{ background: 'var(--success-light)', border: '1px solid var(--success)', borderRadius: '16px', padding: '12px 18px' }}>
                        <p style={{ margin: 0, fontSize: '13px', fontWeight: '700', color: 'var(--success)' }}>💡 Hint: Look for a square where the knight attacks two valuable pieces at once</p>
                    </div>
                )}

                {/* Chess Board */}
                <div style={{ width: '100%', aspectRatio: '1', display: 'grid', gridTemplateColumns: 'repeat(8, 1fr)', border: '4px solid var(--bg-card)', borderRadius: '16px', overflow: 'hidden', boxShadow: 'var(--shadow-lg)' }}>
                    {board.map((_, i) => {
                        const row = Math.floor(i / 8);
                        const col = i % 8;
                        const isDark = (row + col) % 2 === 1;
                        const isSelected = selected === i;
                        const isValidTarget = selected !== null && VALID_MOVES.includes(i);
                        const isAttempted = attempt === i;
                        const isBestMove = showHint && i === BEST_MOVE;

                        let bg = isDark ? 'hsla(215, 20%, 88%, 1)' : 'white';
                        if (isSelected) bg = 'hsla(215, 85%, 80%, 1)';
                        if (isValidTarget) bg = isDark ? 'hsla(155, 60%, 75%, 1)' : 'hsla(155, 60%, 88%, 1)';
                        if (isAttempted && attempt !== BEST_MOVE) bg = 'hsla(0, 80%, 80%, 1)';
                        if (isBestMove) bg = 'hsla(45, 90%, 80%, 1)';

                        return (
                            <div key={i} onClick={() => handleSquareClick(i)} style={{ backgroundColor: bg, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', position: 'relative', transition: 'background-color 0.2s' }}>
                                {PIECES[i] && <span style={{ fontSize: '26px', filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.15))' }}>{PIECES[i].piece}</span>}
                                {isValidTarget && !PIECES[i] && <div style={{ width: '30%', height: '30%', borderRadius: '50%', background: 'hsla(155, 60%, 50%, 0.5)' }} />}
                            </div>
                        );
                    })}
                </div>

                <div style={{ display: 'flex', gap: '12px' }}>
                    <Button variant="secondary" fullWidth size="large" onClick={() => setShowHint(h => !h)}>
                        <Lightbulb size={18} style={{ marginRight: '8px' }} />
                        {showHint ? 'Hide Hint' : 'Hint'}
                    </Button>
                    <Button variant="primary" fullWidth size="large" onClick={() => navigate('/completion', { state: { activity: 'Chess Tactics', duration: elapsed, score: 'Skipped' } })}>
                        <CheckCircle2 size={18} style={{ marginRight: '8px' }} />
                        Skip
                    </Button>
                </div>
            </main>
        </div>
    );
};

export default Chess;

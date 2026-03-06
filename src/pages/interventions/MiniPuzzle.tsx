import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Route } from 'lucide-react';

const BOARD_ROWS = 6;
const BOARD_COLS = 6;
const CELL_SIZE = 50;

interface Point {
    r: number;
    c: number;
}

// Nodes matching a nice inward spiral on a 6x6 grid
const TARGETS = [
    { id: 1, r: 5, c: 0 },
    { id: 2, r: 0, c: 0 },
    { id: 3, r: 0, c: 5 },
    { id: 4, r: 5, c: 5 },
    { id: 5, r: 5, c: 2 },
    { id: 6, r: 2, c: 2 },
    { id: 7, r: 2, c: 4 },
];

export default function MiniPuzzle() {
    const navigate = useNavigate();
    const [path, setPath] = useState<Point[]>([]);
    const [isWin, setIsWin] = useState(false);
    // Use ref to instantly track drawing state during rapid pointer moves
    const isDrawingRef = useRef(false);

    const checkWinCondition = (currentPath: Point[]) => {
        let collected = 0;
        for (const p of currentPath) {
            const pt = TARGETS.find(t => t.r === p.r && t.c === p.c);
            if (pt && pt.id === collected + 1) collected++;
        }
        if (collected === TARGETS.length) {
            setIsWin(true);
            setTimeout(() => navigate('/alignment'), 1500);
        }
    };

    const handleCellEnter = (r: number, c: number) => {
        if (isWin) return;
        setPath(prevPath => {
            if (prevPath.length === 0) {
                // Must start at target 1
                const target = TARGETS.find(t => t.r === r && t.c === c);
                if (target && target.id === 1) {
                    return [{ r, c }];
                }
                return prevPath;
            }

            const last = prevPath[prevPath.length - 1];
            if (last.r === r && last.c === c) return prevPath;

            // Backtracking check
            const index = prevPath.findIndex(p => p.r === r && p.c === c);
            if (index !== -1) {
                return prevPath.slice(0, index + 1);
            }

            // Adjacency check (no diagonals)
            const isAdjacent = Math.abs(last.r - r) + Math.abs(last.c - c) === 1;
            if (!isAdjacent) return prevPath;

            // Target check (must collect in order)
            const target = TARGETS.find(t => t.r === r && t.c === c);
            if (target) {
                let collected = 0;
                for (const p of prevPath) {
                    const pt = TARGETS.find(idxT => idxT.r === p.r && idxT.c === p.c);
                    if (pt && pt.id === collected + 1) collected++;
                }
                if (target.id !== collected + 1) return prevPath;
            }

            const newPath = [...prevPath, { r, c }];
            checkWinCondition(newPath);
            return newPath;
        });
    };

    const handlePointerMove = (e: React.PointerEvent, isDown: boolean = false) => {
        if ((!isDrawingRef.current && !isDown) || isWin) return;
        const element = document.elementFromPoint(e.clientX, e.clientY);
        if (!element) return;
        const rStr = element.getAttribute('data-r');
        const cStr = element.getAttribute('data-c');
        if (rStr !== null && cStr !== null) {
            handleCellEnter(parseInt(rStr), parseInt(cStr));
        }
    };

    const resetPath = () => setPath([]);

    // We calculate SVG stroke styling
    const pathD = path.length > 0
        ? `M ${path.map(p => `${p.c * CELL_SIZE + CELL_SIZE / 2} ${p.r * CELL_SIZE + CELL_SIZE / 2}`).join(' L ')}`
        : '';

    return (
        <div className="app-container" style={{ position: 'relative', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>

            {/* Header */}
            <header style={{ marginBottom: '2rem', zIndex: 10, textAlign: 'center', marginTop: '2rem' }}>
                <div style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', background: 'var(--color-bg-surface)', padding: '1rem', borderRadius: 'var(--radius-lg)', marginBottom: '1rem', boxShadow: '0 4px 20px rgba(0,0,0,0.3)' }}>
                    <Route size={48} color="var(--color-accent-cyan)" />
                </div>
                <h2 style={{ margin: 0, fontSize: '2.5rem', color: 'var(--color-text-primary)' }}>Zip</h2>
                <p style={{ color: 'var(--color-text-secondary)', margin: '0.5rem 0', fontSize: '1.2rem' }}>Complete the path.</p>
                <div style={{ display: 'inline-block', padding: '0.25rem 1rem', background: 'rgba(255, 255, 255, 0.1)', borderRadius: 'var(--radius-pill)', fontSize: '0.875rem', marginTop: '0.5rem' }}>
                    Tracking required
                </div>
            </header>

            {/* Main Interactive Play Area */}
            <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem', touchAction: 'none' }}>

                {/* Container matching standard puzzle app dimensions */}
                <div style={{
                    position: 'relative',
                    width: '100%',
                    maxWidth: '400px',
                    aspectRatio: '1/1',
                    padding: '12px',
                    background: 'var(--color-bg-surface)',
                    borderRadius: '24px',
                    border: '1px solid rgba(255,255,255,0.05)',
                    boxShadow: '0 20px 40px rgba(0,0,0,0.3), inset 0 2px 5px rgba(255,255,255,0.05)',
                    boxSizing: 'border-box'
                }}>
                    <div style={{ position: 'relative', width: '100%', height: '100%', borderRadius: '14px', overflow: 'hidden' }}>

                        {/* SVG Base & Path Layer */}
                        <svg
                            viewBox={`0 0 ${BOARD_COLS * CELL_SIZE} ${BOARD_ROWS * CELL_SIZE}`}
                            preserveAspectRatio="xMidYMid meet"
                            style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
                        >
                            {/* Background Grid Lines Rendering */}
                            {Array.from({ length: BOARD_ROWS }).map((_, r) => (
                                Array.from({ length: BOARD_COLS }).map((_, c) => (
                                    <rect
                                        key={`bg-${r}-${c}`}
                                        x={c * CELL_SIZE} y={r * CELL_SIZE}
                                        width={CELL_SIZE} height={CELL_SIZE}
                                        fill="transparent"
                                        stroke="rgba(255,255,255,0.08)"
                                        strokeWidth="1"
                                    />
                                ))
                            ))}

                            {/* Gradient definition for the vibrant path */}
                            <defs>
                                <linearGradient id="pathGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                                    <stop offset="0%" stopColor="var(--color-accent-purple)" />
                                    <stop offset="100%" stopColor="var(--color-accent-cyan)" />
                                </linearGradient>
                            </defs>

                            {/* The drawn line path */}
                            {path.length > 0 && (
                                <path
                                    d={pathD}
                                    fill="none"
                                    stroke="url(#pathGradient)"
                                    strokeWidth={CELL_SIZE * 0.5}
                                    strokeLinejoin="round"
                                    strokeLinecap="round"
                                    opacity={0.9}
                                />
                            )}

                            {/* Target Nodes on top of the path */}
                            {TARGETS.map(t => {
                                const cx = t.c * CELL_SIZE + CELL_SIZE / 2;
                                const cy = t.r * CELL_SIZE + CELL_SIZE / 2;
                                const isVisited = path.some(p => p.r === t.r && p.c === t.c);
                                const isCurrentTarget = !isVisited && (t.id === 1 || path.some(p => p.r === TARGETS[t.id - 2]?.r && p.c === TARGETS[t.id - 2]?.c));

                                return (
                                    <g key={`target-${t.id}`}>
                                        <circle
                                            cx={cx} cy={cy} r={14}
                                            fill={isVisited ? '#0B0C10' : '#1f2833'}
                                            stroke={isVisited ? 'rgba(255,255,255,0.7)' : (isCurrentTarget && t.id === 1) ? 'var(--color-accent-cyan)' : 'var(--color-text-secondary)'}
                                            strokeWidth={isVisited ? 3 : 2}
                                            style={{ transition: 'all 0.3s ease' }}
                                        />
                                        {/* Target Pulse Effect for the next valid move if path length allows it */}
                                        {t.id === 1 && path.length === 0 && (
                                            <circle cx={cx} cy={cy} r={22} fill="rgba(102,252,241,0.15)" className="pulse-active" />
                                        )}
                                        <text
                                            x={cx} y={cy}
                                            textAnchor="middle" dy="5"
                                            fill={isVisited ? 'rgba(255,255,255,0.9)' : 'var(--color-text-primary)'}
                                            fontSize="13" fontWeight="bold"
                                            style={{ pointerEvents: 'none', userSelect: 'none' }}
                                        >
                                            {t.id}
                                        </text>
                                    </g>
                                )
                            })}
                        </svg>

                        {/* Invisible Grid Capture Layer for flawless pointer tracking */}
                        <div
                            style={{ position: 'absolute', inset: 0, display: 'grid', gridTemplateColumns: `repeat(${BOARD_COLS}, 1fr)`, gridTemplateRows: `repeat(${BOARD_ROWS}, 1fr)`, touchAction: 'none' }}
                            onPointerDown={(e) => {
                                isDrawingRef.current = true;
                                try { (e.target as HTMLElement).setPointerCapture(e.pointerId); } catch (err) { }
                                handlePointerMove(e, true);
                            }}
                            onPointerMove={(e) => handlePointerMove(e, false)}
                            onPointerUp={(e) => {
                                isDrawingRef.current = false;
                                try { (e.target as HTMLElement).releasePointerCapture(e.pointerId); } catch (err) { }
                            }}
                            onPointerCancel={() => { isDrawingRef.current = false; }}
                        >
                            {Array.from({ length: BOARD_ROWS }).map((_, r) => (
                                Array.from({ length: BOARD_COLS }).map((_, c) => (
                                    <div key={`hit-${r}-${c}`} data-r={r} data-c={c} style={{ width: '100%', height: '100%', opacity: 0 }} />
                                ))
                            ))}
                        </div>
                    </div>
                </div>

            </div>

            {/* Footer Buttons */}
            <div style={{ padding: '0 2rem 3rem 2rem', display: 'flex', justifyContent: 'center', gap: '1rem', zIndex: 10 }}>
                <button className="btn btn-secondary" onClick={resetPath} style={{ minWidth: '120px' }}>Clear</button>
            </div>

            {/* Success Overlay */}
            {isWin && (
                <div style={{ position: 'absolute', inset: 0, zIndex: 100, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: 'var(--color-bg-base)', animation: 'fadeIn 0.5s ease-out' }}>
                    <div style={{ width: 80, height: 80, borderRadius: '50%', background: 'var(--color-accent-success)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '2rem', boxShadow: '0 0 30px rgba(0,255,100,0.3)' }}>
                        <Route size={40} color="#000" />
                    </div>
                    <h2>Path Complete</h2>
                    <p style={{ color: 'var(--color-text-secondary)', marginBottom: '2rem' }}>You've successfully aligned your focus.</p>
                </div>
            )}
        </div>
    );
}

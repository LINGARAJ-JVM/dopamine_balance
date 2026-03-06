import React from 'react';

const ProgressBar = ({ progress = 0, height = '10px', color = 'var(--primary)', trackColor = 'var(--border)', glow = true, style }) => {
    const trackStyle = {
        width: '100%',
        height,
        backgroundColor: trackColor,
        borderRadius: 'var(--radius-full)',
        overflow: 'hidden',
        position: 'relative',
        ...style,
    };

    const fillStyle = {
        width: `${Math.min(100, Math.max(0, progress))}%`,
        height: '100%',
        background: glow
            ? `linear-gradient(90deg, var(--primary) 0%, hsl(var(--primary-h), var(--primary-s), 60%) 100%)`
            : color,
        borderRadius: 'var(--radius-full)',
        transition: 'width 0.8s cubic-bezier(0.65, 0, 0.35, 1)',
        boxShadow: glow ? `0 0 12px hsla(var(--primary-h), var(--primary-s), var(--primary-l), 0.4)` : 'none',
    };

    return (
        <div style={trackStyle}>
            <div style={fillStyle}></div>
        </div>
    );
};

export default ProgressBar;

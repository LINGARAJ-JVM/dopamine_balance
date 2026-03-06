import React from 'react';

const Card = ({ children, className = '', noPadding = false, onClick, style, glass = false }) => {
    return (
        <div
            className={`ui-card ${className} ${glass ? 'glass' : ''}`}
            onClick={onClick}
            style={{
                backgroundColor: glass ? 'var(--bg-glass)' : 'var(--bg-card)',
                backdropFilter: glass ? 'blur(12px)' : 'none',
                border: '1px solid var(--border)',
                borderRadius: 'var(--radius-lg)',
                boxShadow: glass ? 'none' : 'var(--shadow-md)',
                padding: noPadding ? '0' : '24px',
                cursor: onClick ? 'pointer' : 'default',
                transition: 'var(--transition)',
                ...style,
            }}
            onMouseOver={(e) => {
                if (onClick) {
                    e.currentTarget.style.transform = 'translateY(-4px)';
                    e.currentTarget.style.boxShadow = 'var(--shadow-lg)';
                    e.currentTarget.style.borderColor = 'hsla(var(--primary-h), var(--primary-s), var(--primary-l), 0.3)';
                }
            }}
            onMouseOut={(e) => {
                if (onClick) {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = glass ? 'none' : 'var(--shadow-md)';
                    e.currentTarget.style.borderColor = 'var(--border)';
                }
            }}
        >
            {children}
        </div>
    );
};

export default Card;

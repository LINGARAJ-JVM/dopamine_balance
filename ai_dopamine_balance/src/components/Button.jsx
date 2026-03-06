import React from 'react';

const Button = ({ children, variant = 'primary', className = '', fullWidth = false, size = 'medium', style, ...props }) => {
    const baseStyle = {
        fontFamily: 'var(--font-body)',
        fontWeight: '600',
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: 'var(--radius-md)',
        cursor: 'pointer',
        transition: 'var(--transition)',
        width: fullWidth ? '100%' : 'auto',
        border: 'none',
        outline: 'none',
        letterSpacing: '-0.01em',
        ...style,
    };

    const sizes = {
        small: { padding: '8px 16px', fontSize: '0.85rem' },
        medium: { padding: '12px 24px', fontSize: '0.95rem' },
        large: { padding: '16px 40px', fontSize: '1.05rem', borderRadius: 'var(--radius-lg)' },
    };

    const variants = {
        primary: {
            backgroundColor: 'var(--primary)',
            color: '#FFFFFF',
            boxShadow: '0 4px 12px hsla(var(--primary-h), var(--primary-s), var(--primary-l), 0.25)',
        },
        secondary: {
            backgroundColor: 'var(--bg-card)',
            color: 'var(--text-main)',
            border: '1px solid var(--border)',
            boxShadow: 'var(--shadow-sm)',
        },
        glass: {
            backgroundColor: 'var(--bg-glass)',
            backdropFilter: 'blur(8px)',
            color: 'var(--primary)',
            border: '1px solid hsla(var(--primary-h), var(--primary-s), var(--primary-l), 0.1)',
        },
        pill: {
            backgroundColor: 'var(--bg-card)',
            color: 'var(--text-muted)',
            border: '1px solid var(--border)',
            borderRadius: 'var(--radius-full)',
        },
        pillActive: {
            backgroundColor: 'var(--primary-light)',
            color: 'var(--primary)',
            border: '1px solid var(--primary)',
            borderRadius: 'var(--radius-full)',
        },
        danger: {
            backgroundColor: 'hsla(0, 85%, 60%, 0.1)',
            color: 'var(--danger)',
            border: '1px solid var(--danger)',
        },
        success: {
            backgroundColor: 'var(--success)',
            color: '#FFFFFF',
            boxShadow: '0 4px 12px hsla(150, 60%, 45%, 0.25)',
        }
    };

    return (
        <button
            className={`ui-button ${variant} ${className}`}
            style={{ ...baseStyle, ...sizes[size], ...variants[variant] }}
            onMouseOver={(e) => {
                e.currentTarget.style.transform = 'translateY(-2px)';
                if (variant === 'primary' || variant === 'success') {
                    e.currentTarget.style.filter = 'brightness(1.05)';
                    e.currentTarget.style.boxShadow = variant === 'primary'
                        ? '0 6px 16px hsla(var(--primary-h), var(--primary-s), var(--primary-l), 0.35)'
                        : '0 6px 16px hsla(150, 60%, 45%, 0.35)';
                } else {
                    e.currentTarget.style.borderColor = 'var(--primary)';
                    e.currentTarget.style.color = variant === 'secondary' ? 'var(--primary)' : e.currentTarget.style.color;
                }
            }}
            onMouseOut={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.filter = 'none';
                e.currentTarget.style.boxShadow = variants[variant].boxShadow || 'none';
                e.currentTarget.style.borderColor = variants[variant].border ? variants[variant].border.split(' ')[2] : 'none';
                if (variant === 'secondary') e.currentTarget.style.color = 'var(--text-main)';
            }}
            {...props}
        >
            {children}
        </button>
    );
};

export default Button;

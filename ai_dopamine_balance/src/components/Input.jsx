import React, { useState } from 'react';

const Input = ({ label, type = 'text', placeholder, value, onChange, icon, style, ...props }) => {
    const [isFocused, setIsFocused] = useState(false);

    const containerStyle = {
        display: 'flex',
        flexDirection: 'column',
        gap: '8px',
        width: '100%',
        ...style,
    };

    const labelStyle = {
        fontFamily: 'var(--font-body)',
        fontWeight: '500',
        fontSize: '13px',
        color: 'var(--text-secondary)',
    };

    const inputWrapperStyle = {
        display: 'flex',
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
        border: `1.5px solid ${isFocused ? 'var(--accent-primary)' : 'var(--accent-light)'}`,
        borderRadius: 'var(--radius-input)',
        padding: '0 16px',
        transition: 'var(--transition-smooth)',
        overflow: 'hidden',
    };

    const inputStyle = {
        flex: 1,
        border: 'none',
        outline: 'none',
        padding: '12px 0',
        fontFamily: 'var(--font-body)',
        fontSize: '16px',
        color: 'var(--text-primary)',
        backgroundColor: 'transparent',
    };

    return (
        <div style={containerStyle}>
            {label && <label style={labelStyle}>{label}</label>}
            <div style={inputWrapperStyle}>
                {icon && <span style={{ marginRight: '12px', color: 'var(--accent-primary)', display: 'flex' }}>{icon}</span>}
                <input
                    type={type}
                    placeholder={placeholder}
                    value={value}
                    onChange={onChange}
                    onFocus={() => setIsFocused(true)}
                    onBlur={() => setIsFocused(false)}
                    style={inputStyle}
                    {...props}
                />
            </div>
        </div>
    );
};

export default Input;

import React from 'react';
import { Bell, Search } from 'lucide-react';

const TopNav = ({ userName = 'Guest', showGreeting = false }) => {
    return (
        <nav className="glass-extreme" style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '20px 24px',
            borderBottom: '1px solid var(--zen-border)',
            position: 'sticky',
            top: 12,
            left: 12,
            right: 12,
            margin: '0 12px',
            borderRadius: '24px',
            zIndex: 100,
        }}>
            {/* Left: Logo */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div className="flex-center" style={{
                    width: '40px', height: '40px', borderRadius: '12px',
                    backgroundColor: 'var(--primary-light)', color: 'var(--primary)',
                    boxShadow: 'var(--shadow-zen)',
                    fontSize: '20px'
                }}>
                    🧠
                </div>
                <span style={{ fontFamily: 'var(--font-heading)', fontWeight: '800', color: 'var(--text-main)', fontSize: '20px', letterSpacing: '-0.04em' }}>
                    DopaBal
                </span>
            </div>

            {/* Right: Actions */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
                <Search size={22} color="var(--text-dim)" style={{ cursor: 'pointer', opacity: 0.6 }} />
                <div style={{ position: 'relative' }}>
                    <Bell size={22} color="var(--text-dim)" style={{ cursor: 'pointer', opacity: 0.6 }} />
                    <div style={{ position: 'absolute', top: '-1px', right: '-1px', width: '8px', height: '8px', borderRadius: '50%', backgroundColor: 'var(--primary)', border: '2px solid white' }} />
                </div>
                <div style={{
                    width: '38px', height: '38px', borderRadius: '50%',
                    border: '2px solid white',
                    backgroundImage: 'url(https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=100&q=80)',
                    backgroundSize: 'cover',
                    cursor: 'pointer',
                    boxShadow: 'var(--shadow-zen)'
                }} />
            </div>
        </nav>
    );
};

export default TopNav;

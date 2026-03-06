import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, BarChart2, CheckSquare, Gamepad2, Settings } from 'lucide-react';

const BottomNav = () => {
    const navItems = [
        { to: '/dashboard', label: 'Home', icon: Home },
        { to: '/insights', label: 'Stats', icon: BarChart2 },
        { to: '/goals', label: 'Goals', icon: CheckSquare },
        { to: '/activity/puzzle', label: 'Play', icon: Gamepad2 },
        { to: '/settings', label: 'Profile', icon: Settings },
    ];

    return (
        <div style={{ padding: '0 20px', position: 'fixed', bottom: '24px', left: 0, right: 0, zIndex: 1000 }}>
            <nav className="glass-extreme" style={{
                display: 'flex',
                justifyContent: 'space-around',
                alignItems: 'center',
                padding: '12px 16px',
                borderRadius: '24px',
                maxWidth: '500px',
                margin: '0 auto',
            }}>
                {navItems.map((item) => (
                    <NavLink
                        key={item.label}
                        to={item.to}
                        style={({ isActive }) => ({
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            gap: '6px',
                            textDecoration: 'none',
                            color: isActive ? 'var(--primary)' : 'var(--text-light)',
                            transition: 'var(--transition)',
                            padding: '8px 12px',
                            borderRadius: 'var(--radius-lg)',
                            backgroundColor: isActive ? 'hsla(var(--primary-h), var(--primary-s), var(--primary-l), 0.08)' : 'transparent',
                        })}
                    >
                        {({ isActive }) => (
                            <>
                                <item.icon size={22} strokeWidth={isActive ? 2.5 : 2} />
                                <span style={{ fontSize: '11px', fontWeight: isActive ? '700' : '500', fontFamily: 'var(--font-body)' }}>{item.label}</span>
                            </>
                        )}
                    </NavLink>
                ))}
            </nav>
        </div>
    );
};

export default BottomNav;

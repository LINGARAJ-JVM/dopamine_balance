/**
 * AuthService
 * Simple localStorage-based auth guard.
 * Sets 'dopabal_onboarded' = 'true' after onboarding completes.
 */
export const AuthService = {
    isAuthenticated: () => localStorage.getItem('dopabal_onboarded') === 'true',
    completeOnboarding: () => localStorage.setItem('dopabal_onboarded', 'true'),
    logout: () => {
        localStorage.removeItem('dopabal_onboarded');
        localStorage.removeItem('dopabal_threshold_breached');
        localStorage.removeItem('dopabal_breached_app');
        localStorage.removeItem('dopabal_usage');
        localStorage.removeItem('dopabal_score_history');
    },

    /** Increment session XP and return totals */
    addXP: (points = 15) => {
        const current = JSON.parse(localStorage.getItem('dopabal_xp') || '{"total":0,"level":1,"sessions":0}');
        current.total += points;
        current.sessions += 1;
        // Level up every 100 XP
        current.level = Math.floor(current.total / 100) + 1;
        localStorage.setItem('dopabal_xp', JSON.stringify(current));
        return current;
    },

    getXP: () => JSON.parse(localStorage.getItem('dopabal_xp') || '{"total":0,"level":1,"sessions":0}'),

    /** Append today's addiction score to rolling 7-day history */
    recordScore: (score) => {
        const today = new Date().toLocaleDateString('en-US', { weekday: 'short' });
        const history = JSON.parse(localStorage.getItem('dopabal_score_history') || '[]');
        // Keep only last 7 entries
        const updated = [...history.filter(h => h.day !== today), { day: today, score }].slice(-7);
        localStorage.setItem('dopabal_score_history', JSON.stringify(updated));
    },

    getScoreHistory: () => {
        const history = JSON.parse(localStorage.getItem('dopabal_score_history') || '[]');
        const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
        const today = new Date().getDay();
        // Build full 7-day view
        return Array.from({ length: 7 }, (_, i) => {
            const dayIdx = (today - 6 + i + 7) % 7;
            const label = days[dayIdx];
            const entry = history.find(h => h.day === label);
            return { day: label, score: entry ? entry.score : 0 };
        });
    }
};

export default AuthService;

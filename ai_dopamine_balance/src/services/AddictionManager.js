import usageMonitor from './UsageMonitor';
import scrollDetector from './ScrollDetector';

/**
 * AddictionManager Service
 * Centralized logic for addiction scoring and intervention selection.
 */
class AddictionManager {
    constructor() {
        this.screenTime = 0; // minutes
        this.scrollIntensity = false; // true if HIGH
        this.appSwitching = 0; // switches in 3 mins
        this.unlockFrequency = 0; // unlocks in 1 hour
        this.eyeFatigue = false;

        this.addictionThreshold = parseInt(localStorage.getItem('dopabal_threshold') || '80');
        this.lastScore = 0;
        this.breachedApp = localStorage.getItem('dopabal_breached_app') || null;
        this._hasBreached = localStorage.getItem('dopabal_threshold_breached') === 'true';

        this.init();
    }

    init() {
        // Listen to usage monitor
        usageMonitor.onLimitReached((app) => {
            console.log(`Limit reached for ${app}`);
            this.breachedApp = app;
            localStorage.setItem('dopabal_breached_app', app);
            this.updateAndCheck();
        });

        // Listen to scroll detector
        scrollDetector.onIntensityChange((isHigh) => {
            this.scrollIntensity = isHigh;
            this.updateAndCheck();
        });

        // Listen for app switching
        window.addEventListener('dopabal_app_switch', (e) => {
            this.appSwitching = e.detail.count;
            this.updateAndCheck();
        });

        // Listen for unlock events
        window.addEventListener('dopabal_unlock', (e) => {
            this.unlockFrequency = e.detail.count;
            this.updateAndCheck();
        });
    }

    setEyeFatigue(isFatigued) {
        this.eyeFatigue = isFatigued;
        this.updateAndCheck();
    }

    setAppSwitching(count) {
        this.appSwitching = count;
        this.updateAndCheck();
    }

    setUnlockFrequency(count) {
        this.unlockFrequency = count;
        this.updateAndCheck();
    }

    calculateScore() {
        let score = 0;

        // 1. Screen Usage (> 20 mins) - 40 pts
        const activeUsage = Object.values(usageMonitor.currentUsage).reduce((a, b) => a + b, 0);
        if (activeUsage > 20) score += 40;

        // 2. Scroll Intensity (High) - 25 pts
        if (this.scrollIntensity) score += 25;

        // 3. App Switching (High > 10) - 15 pts
        if (this.appSwitching > 10) score += 15;

        // 4. Unlock Frequency (High > 30) - 10 pts
        if (this.unlockFrequency > 30) score += 10;

        // 5. Eye Fatigue (Detected) - 10 pts
        if (this.eyeFatigue) score += 10;

        this.lastScore = score;
        return score;
    }

    getContext() {
        // SIH Context Mapping

        // Boredom: Rapid app switching or low interaction context
        if (this.appSwitching > 10) return 'BOREDOM';

        // Loneliness: Passive social scrolling (long time in social, low interaction)
        const socialApps = ['Instagram', 'YouTube', 'TikTok'];
        const socialTime = socialApps.reduce((acc, app) => acc + (usageMonitor.currentUsage[app] || 0), 0);
        if (socialTime > 30) return 'LONELINESS';

        // Insomnia: Late night usage
        const hour = new Date().getHours();
        const totalTime = Object.values(usageMonitor.currentUsage).reduce((a, b) => a + b, 0);
        if ((hour >= 23 || hour <= 4) && totalTime > 15) return 'INSOMNIA';

        // Stress: Frequent short unlocks/checking
        if (this.unlockFrequency > 25) return 'STRESS';

        return 'GENERAL';
    }

    getRecommendedActivity(context) {
        if (this.eyeFatigue) return 'Eye_Exercise';

        switch (context) {
            case 'BOREDOM': return 'Puzzle'; // Brain games for controlled dopamine
            case 'LONELINESS': return 'Social_Challenge'; // Social dopamine replacement
            case 'STRESS': return 'Breathing_Exercise'; // Vagus nerve reset
            case 'INSOMNIA': return 'Music_Therapy'; // Alpha waves for rest
            default: return 'Chess_Puzzle'; // Strategic thinking override
        }
    }

    updateAndCheck() {
        const score = this.calculateScore();
        if (score >= this.addictionThreshold) {
            this._hasBreached = true;
            localStorage.setItem('dopabal_threshold_breached', 'true');
            this.triggerIntervention();
        }
    }

    triggerIntervention() {
        const context = this.getContext();
        const activity = this.getRecommendedActivity(context);

        // Signal the Overlay (using CustomEvent for easy integration in React)
        const event = new CustomEvent('dopabal_intervention', {
            detail: { score: this.lastScore, context, activity, app: this.breachedApp }
        });
        window.dispatchEvent(event);
    }

    /** Returns true if the addiction threshold has been breached */
    hasReachedThreshold() {
        return this._hasBreached;
    }

    /** Returns the last computed addiction score */
    getLastScore() {
        return this.lastScore;
    }

    /** Returns the app name that most recently triggered the limit */
    getBreachedApp() {
        return this.breachedApp;
    }

    /** Resets breach state after a therapeutic session completes */
    clearBreach() {
        this._hasBreached = false;
        this.breachedApp = null;
        this.lastScore = 0;
        localStorage.removeItem('dopabal_threshold_breached');
        localStorage.removeItem('dopabal_breached_app');
    }

    /** Updates the addiction threshold and persists it */
    setThreshold(value) {
        this.addictionThreshold = value;
        localStorage.setItem('dopabal_threshold', String(value));
    }

    /** Returns per-app usage vs limits for UI display */
    getAppUsageStatus() {
        return Object.entries(usageMonitor.limits).map(([app, limit]) => ({
            app,
            used: usageMonitor.currentUsage[app] || 0,
            limit,
            percent: Math.min(100, ((usageMonitor.currentUsage[app] || 0) / limit) * 100)
        }));
    }
}

export const addictionManager = new AddictionManager();
export default addictionManager;

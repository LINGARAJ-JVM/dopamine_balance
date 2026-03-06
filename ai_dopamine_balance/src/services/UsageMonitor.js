// Simulated Usage Monitor for DopaBal
// In a real Android app, this would be a background service.
// For the prototype, we use localStorage to track time and trigger events.

class UsageMonitor {
    constructor() {
        this.limits = {
            'Instagram': 20,
            'YouTube': 30,
            'Twitter': 15
        };
        // Restore user-configured limits from Settings
        const savedLimits = localStorage.getItem('dopabal_limits');
        if (savedLimits) {
            try { Object.assign(this.limits, JSON.parse(savedLimits)); } catch (e) { }
        }
        this.currentUsage = JSON.parse(localStorage.getItem('dopabal_usage')) || {};
        this.switchCount = 0;
        this.lastApp = null;
        this.listeners = [];
        this.intervalFactory = null;
        this.unlockCount = 0;

        // Reset switch count every 3 minutes
        setInterval(() => {
            this.switchCount = 0;
        }, 180000);

        // Reset unlock count every hour
        setInterval(() => {
            this.unlockCount = 0;
        }, 3600000);

        // Listen for visibility change to simulate unlock/check behavior
        document.addEventListener('visibilitychange', () => {
            if (document.visibilityState === 'visible') {
                this.unlockCount++;
                window.dispatchEvent(new CustomEvent('dopabal_unlock', { detail: { count: this.unlockCount } }));
            }
        });
    }

    startTracking(appName) {
        this.stopTracking();

        if (this.lastApp && this.lastApp !== appName) {
            this.switchCount++;
            // Check in AddictionManager via global access or event
            window.dispatchEvent(new CustomEvent('dopabal_app_switch', { detail: { count: this.switchCount } }));
        }
        this.lastApp = appName;

        if (!this.currentUsage[appName]) {
            this.currentUsage[appName] = 0;
        }

        this.interval = setInterval(() => {
            this.currentUsage[appName] += 1;
            localStorage.setItem('dopabal_usage', JSON.stringify(this.currentUsage));

            if (this.currentUsage[appName] >= this.limits[appName]) {
                this.notifyLimitReached(appName);
            }
        }, 60000); // Check every minute
    }

    stopTracking() {
        if (this.interval) {
            clearInterval(this.interval);
        }
    }

    notifyLimitReached(appName) {
        this.listeners.forEach(callback => callback(appName));
    }

    onLimitReached(callback) {
        this.listeners.push(callback);
    }

    resetUsage() {
        this.currentUsage = {};
        localStorage.removeItem('dopabal_usage');
    }
}

export const usageMonitor = new UsageMonitor();
export default usageMonitor;

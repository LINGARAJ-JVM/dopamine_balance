/**
 * ScrollDetector Service
 * Detects scroll intensity to identify "doomscrolling" behavior.
 */
class ScrollDetector {
    constructor() {
        this.scrollCount = 0;
        this.scrollThreshold = 50; // scrolls per minute
        this.windowSize = 60000; // 60 seconds
        this.listeners = [];
        this.isActive = false;
    }

    start() {
        if (this.isActive) return;
        this.isActive = true;
        this.scrollCount = 0;

        // Listen for scroll events on the window
        window.addEventListener('scroll', this.handleScroll.bind(this), { passive: true });
        window.addEventListener('wheel', this.handleScroll.bind(this), { passive: true });
        window.addEventListener('touchmove', this.handleScroll.bind(this), { passive: true });

        // Periodically check intensity
        this.checkInterval = setInterval(() => {
            const intensity = this.calculateIntensity();
            this.notifyListeners(intensity);
            this.scrollCount = 0; // Reset for next window
        }, this.windowSize);
    }

    stop() {
        this.isActive = false;
        window.removeEventListener('scroll', this.handleScroll);
        window.removeEventListener('wheel', this.handleScroll);
        window.removeEventListener('touchmove', this.handleScroll);
        if (this.checkInterval) clearInterval(this.checkInterval);
    }

    handleScroll() {
        if (!this.isActive) return;
        this.scrollCount++;
    }

    calculateIntensity() {
        // Returns true if intensity is HIGH
        return this.scrollCount > this.scrollThreshold;
    }

    onIntensityChange(callback) {
        this.listeners.push(callback);
    }

    notifyListeners(isHighIntensity) {
        this.listeners.forEach(callback => callback(isHighIntensity));
    }
}

export const scrollDetector = new ScrollDetector();
export default scrollDetector;

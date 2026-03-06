import addictionManager from './services/AddictionManager';
import scrollDetector from './services/ScrollDetector';

/**
 * Verification Script for Addiction Detection Algorithms
 */
console.log("--- Dopabal Algorithm Verification ---");

// 1. Verify Scroll Intensity
scrollDetector.start();
console.log("ScrollDetector started. Manually scroll to see intensity changes.");

// 2. Verify App Switching
window.dispatchEvent(new CustomEvent('dopabal_app_switch', { detail: { count: 12 } }));
console.log("Simulated 12 app switches. Current switches:", addictionManager.appSwitching);

// 3. Verify Phone Unlocks
window.dispatchEvent(new CustomEvent('dopabal_unlock', { detail: { count: 35 } }));
console.log("Simulated 35 phone unlocks. Current frequency:", addictionManager.unlockFrequency);

// 4. Verify Addiction Score Calculation
const score = addictionManager.calculateScore();
const context = addictionManager.getContext();
const activity = addictionManager.getRecommendedActivity(context);

console.log("--- RESULTS ---");
console.log("Calculated Addiction Score:", score);
console.log("Detected Context:", context);
console.log("Recommended Activity:", activity);

if (score >= addictionManager.addictionThreshold) {
    console.log("SUCCESS: Addiction threshold exceeded. Intervention triggered.");
} else {
    console.log("INFO: Score below threshold.");
}

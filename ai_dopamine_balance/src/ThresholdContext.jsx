import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import addictionManager from './services/AddictionManager';

/**
 * ThresholdContext
 * Global state for addiction threshold breach status.
 * Activities (eye, puzzle, music, chess, breathing) are only accessible
 * when hasBreached === true.
 */
const ThresholdContext = createContext(null);

export const ThresholdProvider = ({ children }) => {
    const [score, setScore] = useState(addictionManager.getLastScore());
    const [hasBreached, setHasBreached] = useState(addictionManager.hasReachedThreshold());
    const [breachedApp, setBreachedApp] = useState(addictionManager.getBreachedApp());
    const [interventionData, setInterventionData] = useState(null);

    useEffect(() => {
        // Listen for intervention events fired by AddictionManager
        const handleIntervention = (e) => {
            const { score: s, context, activity, app } = e.detail;
            setScore(s);
            setHasBreached(true);
            setBreachedApp(app || null);
            setInterventionData({ score: s, context, activity, app });
        };

        window.addEventListener('dopabal_intervention', handleIntervention);
        return () => window.removeEventListener('dopabal_intervention', handleIntervention);
    }, []);

    // Poll score every 30s so Dashboard stays live even without an event
    useEffect(() => {
        const tick = () => {
            const s = addictionManager.calculateScore();
            setScore(s);
        };
        const id = setInterval(tick, 30000);
        return () => clearInterval(id);
    }, []);

    const clearBreach = useCallback(() => {
        addictionManager.clearBreach();
        setHasBreached(false);
        setBreachedApp(null);
        setScore(0);
        setInterventionData(null);
    }, []);

    // Re-sync on mount in case localStorage had a persisted breach
    useEffect(() => {
        setHasBreached(addictionManager.hasReachedThreshold());
        setBreachedApp(addictionManager.getBreachedApp());
        setScore(addictionManager.getLastScore());
    }, []);

    return (
        <ThresholdContext.Provider value={{ score, hasBreached, breachedApp, interventionData, clearBreach }}>
            {children}
        </ThresholdContext.Provider>
    );
};

/** Hook to consume threshold state inside any component */
export const useThreshold = () => {
    const ctx = useContext(ThresholdContext);
    if (!ctx) throw new Error('useThreshold must be used inside <ThresholdProvider>');
    return ctx;
};

export default ThresholdContext;

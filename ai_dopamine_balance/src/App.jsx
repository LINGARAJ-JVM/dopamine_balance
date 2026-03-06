import { Routes, Route, Navigate } from 'react-router-dom';
import { ThresholdProvider } from './ThresholdContext';
import AuthService from './services/AuthService';

import LandingPage from './pages/LandingPage';
import Onboarding from './pages/Onboarding';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import GoalManager from './pages/GoalManager';
import Insights from './pages/Insights';
import Overlay from './pages/Overlay';
import CompletionScreen from './pages/Completion';
import Settings from './pages/Settings';
import SocialChallenge from './pages/SocialChallenge';
import GuardianSetup from './pages/GuardianSetup';

import Chess from './pages/activities/Chess';
import Puzzle from './pages/activities/Puzzle';
import EyeExercise from './pages/activities/EyeExercise';
import Breathing from './pages/activities/Breathing';
import MusicTherapy from './pages/activities/MusicTherapy';

import ThresholdGate from './components/ThresholdGate';

/** Auth guard: redirect to /onboarding if the user hasn't completed setup */
const RequireAuth = ({ children }) =>
  AuthService.isAuthenticated() ? children : <Navigate to="/onboarding" replace />;

function App() {
  return (
    <ThresholdProvider>
      <Routes>
        {/* 1. Setup & Entry Flow */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/onboarding" element={<Onboarding />} />
        <Route path="/login" element={<Login />} />
        <Route path="/guardian-setup" element={<GuardianSetup />} />

        {/* 2. Unified Wellness Hub — requires onboarding */}
        <Route path="/dashboard" element={<RequireAuth><Dashboard /></RequireAuth>} />
        <Route path="/goals" element={<RequireAuth><GoalManager /></RequireAuth>} />
        <Route path="/insights" element={<RequireAuth><Insights /></RequireAuth>} />
        <Route path="/settings" element={<RequireAuth><Settings /></RequireAuth>} />

        {/* 3. Therapeutic Activities — requires onboarding AND addiction threshold */}
        <Route path="/activity">
          <Route path="chess" element={<RequireAuth><ThresholdGate><Chess /></ThresholdGate></RequireAuth>} />
          <Route path="puzzle" element={<RequireAuth><ThresholdGate><Puzzle /></ThresholdGate></RequireAuth>} />
          <Route path="eye" element={<RequireAuth><ThresholdGate><EyeExercise /></ThresholdGate></RequireAuth>} />
          <Route path="breathing" element={<RequireAuth><ThresholdGate><Breathing /></ThresholdGate></RequireAuth>} />
          <Route path="music" element={<RequireAuth><ThresholdGate><MusicTherapy /></ThresholdGate></RequireAuth>} />
        </Route>

        {/* 4. System & Feedback */}
        <Route path="/overlay" element={<RequireAuth><Overlay /></RequireAuth>} />
        <Route path="/completion" element={<RequireAuth><CompletionScreen /></RequireAuth>} />
        <Route path="/social" element={<RequireAuth><ThresholdGate><SocialChallenge /></ThresholdGate></RequireAuth>} />

        {/* Catch-all */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </ThresholdProvider>
  );
}

export default App;

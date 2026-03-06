import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Splash from './pages/Splash';
import Auth from './pages/Auth';
import Preferences from './pages/Preferences';
import InitialGoals from './pages/InitialGoals';
import Dashboard from './pages/Dashboard';
import Intercept from './pages/Intercept';
import EyeDetector from './pages/interventions/EyeDetector';
import MiniPuzzle from './pages/interventions/MiniPuzzle';
import ChessIntervention from './pages/interventions/ChessIntervention';
import GoalAlignment from './pages/GoalAlignment';

function App() {
  return (
    <Router>
      <div className="app-container">
        <Routes>
          <Route path="/" element={<Splash />} />
          <Route path="/auth" element={<Auth />} />
          <Route path="/preferences" element={<Preferences />} />
          <Route path="/goals/initial" element={<InitialGoals />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/intercept" element={<Intercept />} />

          {/* Intervention Routes */}
          <Route path="/intervention/eye" element={<EyeDetector />} />
          <Route path="/intervention/puzzle" element={<MiniPuzzle />} />
          <Route path="/intervention/chess" element={<ChessIntervention />} />

          <Route path="/alignment" element={<GoalAlignment />} />

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;

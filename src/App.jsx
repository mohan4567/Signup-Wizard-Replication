import { Routes, Route, Navigate } from 'react-router-dom';
import LandingPage from './pages/LandingPage.jsx';
import TermsPage from './pages/TermsPage.jsx';
import SignupPage from './pages/SignupPage.jsx';
import SuccessPage from './pages/SuccessPage.jsx';
import Toast from './components/Toast.jsx';
import { useSignup } from './hooks/useSignup.js';

export default function App() {
  const { toasts, removeToast } = useSignup();

  return (
    <div className="page">
      <Toast toasts={toasts} onDismiss={removeToast} />
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/terms" element={<TermsPage />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route path="/success" element={<SuccessPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  );
}

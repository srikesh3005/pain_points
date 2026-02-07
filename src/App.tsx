import { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import InputPage from './pages/InputPage';
import LoadingPage from './pages/LoadingPage';
import ResultsPage from './pages/ResultsPage';
import ErrorPage from './pages/ErrorPage';
import IdeasPage from './pages/IdeasPage';
import PaywallPage from './pages/PaywallPage';
import AuthPage from './pages/AuthPage';
import { AnalysisResult } from './types';
import { AuthProvider } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import ProtectedRoute from './components/ProtectedRoute';

function App() {
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(() => {
    try {
      const stored = sessionStorage.getItem('analysisResult');
      return stored ? (JSON.parse(stored) as AnalysisResult) : null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    try {
      if (analysisResult) {
        sessionStorage.setItem('analysisResult', JSON.stringify(analysisResult));
      } else {
        sessionStorage.removeItem('analysisResult');
      }
    } catch {
      // Ignore storage errors
    }
  }, [analysisResult]);

  return (
    <ThemeProvider>
      <AuthProvider>
        <BrowserRouter>
          <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/auth" element={<AuthPage />} />
          <Route
            path="/input"
            element={
              <ProtectedRoute>
                <InputPage onAnalyze={setAnalysisResult} />
              </ProtectedRoute>
            }
          />
          <Route
            path="/loading"
            element={
              <ProtectedRoute>
                <LoadingPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/results"
            element={
              <ProtectedRoute>
                <ResultsPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/ideas"
            element={
              <ProtectedRoute>
                <IdeasPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/paywall"
            element={
              <ProtectedRoute>
                <PaywallPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/error"
            element={
              <ProtectedRoute>
                <ErrorPage />
              </ProtectedRoute>
            }
          />
        </Routes>
      </BrowserRouter>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;

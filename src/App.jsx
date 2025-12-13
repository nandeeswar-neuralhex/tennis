import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';

// Auth Pages
import SplashScreen from './pages/auth/SplashScreen';
import WelcomeScreen from './pages/auth/WelcomeScreen';
import LoginScreen from './pages/auth/LoginScreen';
import SignupScreen from './pages/auth/SignupScreen';

// Main App Pages
import Dashboard from './pages/dashboard/Dashboard';
import UploadScreen from './pages/upload/UploadScreen';
import AnalysisLoadingScreen from './pages/analysis/AnalysisLoadingScreen';
import AnalysisResultsScreen from './pages/analysis/AnalysisResultsScreen';
import HistoryScreen from './pages/history/HistoryScreen';
import ProfileScreen from './pages/profile/ProfileScreen';

// Protected Route Component
const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return <SplashScreen />;
  }

  return isAuthenticated ? children : <Navigate to="/welcome" />;
};

// Public Route Component (redirect if authenticated)
const PublicRoute = ({ children }) => {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return <SplashScreen />;
  }

  return !isAuthenticated ? children : <Navigate to="/dashboard" />;
};

function AppRoutes() {
  return (
    <Routes>
      {/* Splash Screen */}
      <Route path="/" element={<SplashScreen />} />

      {/* Auth Routes */}
      <Route
        path="/welcome"
        element={
          <PublicRoute>
            <WelcomeScreen />
          </PublicRoute>
        }
      />
      <Route
        path="/login"
        element={
          <PublicRoute>
            <LoginScreen />
          </PublicRoute>
        }
      />
      <Route
        path="/signup"
        element={
          <PublicRoute>
            <SignupScreen />
          </PublicRoute>
        }
      />

      {/* Protected Routes */}
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/upload"
        element={
          <ProtectedRoute>
            <UploadScreen />
          </ProtectedRoute>
        }
      />
      <Route
        path="/analysis/loading"
        element={
          <ProtectedRoute>
            <AnalysisLoadingScreen />
          </ProtectedRoute>
        }
      />
      <Route
        path="/analysis/:id"
        element={
          <ProtectedRoute>
            <AnalysisResultsScreen />
          </ProtectedRoute>
        }
      />
      <Route
        path="/history"
        element={
          <ProtectedRoute>
            <HistoryScreen />
          </ProtectedRoute>
        }
      />
      <Route
        path="/profile"
        element={
          <ProtectedRoute>
            <ProfileScreen />
          </ProtectedRoute>
        }
      />

      {/* Catch all - redirect to splash */}
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;

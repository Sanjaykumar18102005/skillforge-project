import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Layout from './components/Layout';
import ProtectedRoute from './components/ProtectedRoute';
import LoginPage from './components/auth/LoginPage';
import HomePage from './pages/HomePage';
import GamesPage from './pages/GamesPage';
import ProfilePage from './pages/ProfilePage';
import AboutPage from './pages/AboutPage';
import UserManagementPage from './pages/admin/UserManagementPage';
import AssistantPage from './pages/admin/AssistantPage';
import UserRecordsPage from './pages/admin/UserRecordsPage';
import DevelopmentPage from './pages/admin/DevelopmentPage';

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          
          <Route path="/" element={
            <ProtectedRoute>
              <Layout />
            </ProtectedRoute>
          }>
            <Route index element={<HomePage />} />
            <Route path="games" element={<GamesPage />} />
            <Route path="profile" element={<ProfilePage />} />
            <Route path="about" element={<AboutPage />} />
            
            {/* Admin Routes */}
            <Route path="admin/users" element={
              <ProtectedRoute requiredRole="admin">
                <UserManagementPage />
              </ProtectedRoute>
            } />
            <Route path="admin/assistant" element={
              <ProtectedRoute requiredRole="admin">
                <AssistantPage />
              </ProtectedRoute>
            } />
            <Route path="admin/records" element={
              <ProtectedRoute requiredRole="admin">
                <UserRecordsPage />
              </ProtectedRoute>
            } />
            <Route path="admin/development" element={
              <ProtectedRoute requiredRole="admin">
                <DevelopmentPage />
              </ProtectedRoute>
            } />
          </Route>
          
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
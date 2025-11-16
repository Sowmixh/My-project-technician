import { useState, useEffect } from 'react';
import { LandingPage } from './components/LandingPage';
import { AuthPage } from './components/AuthPage';
import { CustomerDashboard } from './components/CustomerDashboard';
import { TechnicianDashboard } from './components/TechnicianDashboard';
import { DeliveryDashboard } from './components/DeliveryDashboard';
import { AdminDashboard } from './components/AdminDashboard';
import { Toaster } from './components/ui/sonner';
import { authService } from './lib/authService';

type AppState = 'landing' | 'auth' | 'dashboard';

export default function App() {
  const [appState, setAppState] = useState<AppState>('landing');
  const [authMode, setAuthMode] = useState<'login' | 'signup'>('login');
  const [currentUser, setCurrentUser] = useState<any>(null);

  // Check for existing session on mount
  useEffect(() => {
    const savedUser = authService.getCurrentUser();
    if (savedUser) {
      setCurrentUser(savedUser);
      setAppState('dashboard');
    }
  }, []);

  const handleSignIn = () => {
    setAuthMode('login');
    setAppState('auth');
  };

  const handleSignUp = () => {
    setAuthMode('signup');
    setAppState('auth');
  };

  const handleLogin = (user: any) => {
    setCurrentUser(user);
    setAppState('dashboard');
  };

  const handleLogout = () => {
    authService.logout();
    setCurrentUser(null);
    setAppState('landing');
  };

  const handleBackToLanding = () => {
    setAppState('landing');
  };

  const renderDashboard = () => {
    if (!currentUser) return null;

    switch (currentUser.role) {
      case 'customer':
        return <CustomerDashboard user={currentUser} onLogout={handleLogout} />;
      case 'technician':
        return <TechnicianDashboard user={currentUser} onLogout={handleLogout} />;
      case 'delivery':
        return <DeliveryDashboard user={currentUser} onLogout={handleLogout} />;
      case 'admin':
        return <AdminDashboard user={currentUser} onLogout={handleLogout} />;
      default:
        return null;
    }
  };

  return (
    <>
      {appState === 'landing' && (
        <LandingPage onSignIn={handleSignIn} onSignUp={handleSignUp} />
      )}
      
      {appState === 'auth' && (
        <AuthPage 
          onBack={handleBackToLanding} 
          onLogin={handleLogin}
          isSignUp={authMode === 'signup'}
        />
      )}
      
      {appState === 'dashboard' && renderDashboard()}
      
      <Toaster richColors position="top-right" />
    </>
  );
}

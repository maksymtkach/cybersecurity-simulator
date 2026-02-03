import { useState, useEffect } from 'react';
import { AuthPage } from './features/auth/AuthPage';
import { AdminPage } from './features/admin/AdminPage';
import { AdminLogin } from './features/admin/AdminLogin';
import { SecurityInfoPage } from './features/security/SecurityInfoPage';
import { checkAuthStatus } from './features/admin/api/admin.client';

type Page = 'auth' | 'admin' | 'admin-login' | 'security-info' | 'loading';

function App() {
  const [currentPage, setCurrentPage] = useState<Page>('auth');
  const [isCheckingAuth, setIsCheckingAuth] = useState(true);

  useEffect(() => {
    const checkAuth = async () => {
      const path = window.location.pathname;

      if (path.startsWith('/admin')) {
        setIsCheckingAuth(true);
        const isAuthenticated = await checkAuthStatus();
        setCurrentPage(isAuthenticated ? 'admin' : 'admin-login');
        setIsCheckingAuth(false);
      } else if (path.startsWith('/security-info')) {
        setCurrentPage('security-info');
        setIsCheckingAuth(false);
      } else {
        setCurrentPage('auth');
        setIsCheckingAuth(false);
      }
    };

    checkAuth();

    const handlePopState = () => {
      checkAuth();
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const handleAdminLogin = () => {
    setCurrentPage('admin');
  };

  if (isCheckingAuth && window.location.pathname.startsWith('/admin')) {
    return (
      <div className="min-h-screen bg-[#1a1a1a] flex items-center justify-center">
        <div className="text-white text-lg">Перевірка авторизації...</div>
      </div>
    );
  }

  if (currentPage === 'admin-login') {
    return <AdminLogin onLogin={handleAdminLogin} />;
  }

  if (currentPage === 'admin') {
    return <AdminPage />;
  }

  if (currentPage === 'security-info') {
    return <SecurityInfoPage />;
  }

  return <AuthPage />;
}

export default App;

import { useState, useCallback } from 'react';
import LoginPage from './LoginPage';
import RegisterPage from './RegisterPage';
import SuccessPage from './SuccessPage';
import api from './api';
import './auth.css';

type Page = 'login' | 'register' | 'success';

interface LoggedInUser {
  username?: string;
  email?: string;
  fullname?: string;
}

function App() {
  const [page, setPage] = useState<Page>('login');
  const [animClass, setAnimClass] = useState('page-wrapper--enter');
  const [user, setUser] = useState<LoggedInUser | null>(null);

  const switchPage = useCallback((target: Page) => {
    setAnimClass('page-wrapper--exit');
    setTimeout(() => {
      setPage(target);
      setAnimClass('page-wrapper--enter');
    }, 300);
  }, []);

  const handleLoginSuccess = useCallback(
    (loggedInUser: LoggedInUser) => {
      setUser(loggedInUser);
      switchPage('success');
    },
    [switchPage]
  );

  const [loggingOut, setLoggingOut] = useState(false);
  const [logoutError, setLogoutError] = useState<string | null>(null);

  const handleLogout = useCallback(async () => {
    setLogoutError(null);
    setLoggingOut(true);
    try {
      await api.post('/auth/logout');
    } catch (err: any) {
      setLogoutError(
        err?.response?.data?.message || 'Logout failed. Please try again.'
      );
      setLoggingOut(false);
      return;
    }
    localStorage.removeItem('token');
    sessionStorage.removeItem('token');
    setUser(null);
    setLoggingOut(false);
    switchPage('login');
  }, [switchPage]);

  return (
    <div className={`page-wrapper ${animClass}`} key={page}>
      {page === 'register' && (
        <RegisterPage onSwitchToLogin={() => switchPage('login')} />
      )}
      {page === 'login' && (
        <LoginPage
          onSwitchToRegister={() => switchPage('register')}
          onLoginSuccess={handleLoginSuccess}
        />
      )}
      {page === 'success' && (
        <SuccessPage
          user={user}
          onLogout={handleLogout}
          loggingOut={loggingOut}
          logoutError={logoutError}
        />
      )}
    </div>
  );
}

export default App;

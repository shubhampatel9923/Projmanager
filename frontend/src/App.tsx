import { useState, useCallback } from 'react';
import LoginPage from './LoginPage';
import RegisterPage from './RegisterPage';
import './auth.css';

type Page = 'login' | 'register';

function App() {
  const [page, setPage] = useState<Page>('login');
  const [animClass, setAnimClass] = useState('page-wrapper--enter');

  const switchPage = useCallback((target: Page) => {
    // Exit animation
    setAnimClass('page-wrapper--exit');
    setTimeout(() => {
      setPage(target);
      // Enter animation
      setAnimClass('page-wrapper--enter');
    }, 300);
  }, []);

  return (
    <div className={`page-wrapper ${animClass}`} key={page}>
      {page === 'register' ? (
        <RegisterPage onSwitchToLogin={() => switchPage('login')} />
      ) : (
        <LoginPage onSwitchToRegister={() => switchPage('register')} />
      )}
    </div>
  );
}

export default App;

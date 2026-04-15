import { useState } from 'react';
import api from './api';
import InteractiveBg from './InteractiveBg';
import TypeWriter from './TypeWriter';
import { triggerConfetti } from './confetti';
import './auth.css';

interface LoginForm {
  email: string;
  password: string;
}

interface LoggedInUser {
  username?: string;
  email?: string;
  fullname?: string;
}

interface LoginPageProps {
  onSwitchToRegister: () => void;
  onLoginSuccess: (user: LoggedInUser) => void;
}

function LoginPage({ onSwitchToRegister, onLoginSuccess }: LoginPageProps) {
  const [form, setForm] = useState<LoginForm>({ email: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [message, setMessage] = useState('');
  const [isError, setIsError] = useState(false);
  const [loading, setLoading] = useState(false);
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    try {
      const res = await api.post('/auth/login', {
        email: form.email,
        password: form.password,
      });

      setMessage(res.data.message || 'Login successful!');
      setIsError(false);
      triggerConfetti();

      const { accessToken, user } = res.data.data || {};
      if (accessToken) {
        const storage = rememberMe ? localStorage : sessionStorage;
        storage.setItem('token', accessToken);
      }

      setTimeout(() => onLoginSuccess(user || { email: form.email }), 600);
    } catch (err: any) {
      const errorMsg =
        err.response?.data?.message || err.message || 'Something went wrong';
      setMessage(errorMsg);
      setIsError(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <InteractiveBg />

      <div className="auth-card">
        <div className="auth-brand">
          <div className="auth-brand-icon">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6A2.25 2.25 0 0 1 6 3.75h2.25A2.25 2.25 0 0 1 10.5 6v2.25a2.25 2.25 0 0 1-2.25 2.25H6a2.25 2.25 0 0 1-2.25-2.25V6ZM3.75 15.75A2.25 2.25 0 0 1 6 13.5h2.25a2.25 2.25 0 0 1 2.25 2.25V18a2.25 2.25 0 0 1-2.25 2.25H6A2.25 2.25 0 0 1 3.75 18v-2.25ZM13.5 6a2.25 2.25 0 0 1 2.25-2.25H18A2.25 2.25 0 0 1 20.25 6v2.25A2.25 2.25 0 0 1 18 10.5h-2.25a2.25 2.25 0 0 1-2.25-2.25V6ZM13.5 15.75a2.25 2.25 0 0 1 2.25-2.25H18a2.25 2.25 0 0 1 2.25 2.25V18A2.25 2.25 0 0 1 18 20.25h-2.25a2.25 2.25 0 0 1-2.25-2.25v-2.25Z" />
            </svg>
          </div>
          <h1><TypeWriter text="Welcome back" /></h1>
          <p>Sign in to continue to your workspace</p>
        </div>

        <form className="auth-form" onSubmit={handleSubmit}>
          <div className="float-field">
            <input id="login-email" name="email" type="email" placeholder="Email" value={form.email} onChange={handleChange} autoComplete="email" required />
            <label className="float-label" htmlFor="login-email">Email address</label>
          </div>

          <div className="float-field float-field--pw">
            <input id="login-password" name="password" type={showPassword ? 'text' : 'password'} placeholder="Password" value={form.password} onChange={handleChange} autoComplete="current-password" required />
            <label className="float-label" htmlFor="login-password">Password</label>
            <button type="button" className="pw-toggle" onClick={() => setShowPassword(!showPassword)} aria-label={showPassword ? 'Hide password' : 'Show password'}>
              {showPassword ? (
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M3.98 8.223A10.477 10.477 0 0 0 1.934 12c1.292 4.338 5.31 7.5 10.066 7.5.993 0 1.953-.138 2.863-.395M6.228 6.228A10.451 10.451 0 0 1 12 4.5c4.756 0 8.773 3.162 10.065 7.498a10.522 10.522 0 0 1-4.293 5.774M6.228 6.228 3 3m3.228 3.228 3.65 3.65m7.894 7.894L21 21m-3.228-3.228-3.65-3.65m0 0a3 3 0 1 0-4.243-4.243m4.242 4.242L9.88 9.88" /></svg>
              ) : (
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 0 1 0-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178Z" /><path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" /></svg>
              )}
            </button>
          </div>

          <div className="auth-options">
            <label className="remember-me">
              <input type="checkbox" checked={rememberMe} onChange={(e) => setRememberMe(e.target.checked)} />
              <span>Remember me</span>
            </label>
            <button type="button" className="forgot-link">Forgot password?</button>
          </div>

          <button type="submit" className="auth-btn" disabled={loading}>
            {loading ? <div className="btn-spinner" /> : <span>Sign in</span>}
          </button>

          {message && (
            <div className={`auth-message ${isError ? 'error' : 'success'}`}>{message}</div>
          )}
        </form>

        <div className="auth-divider"><span>or</span></div>
        <div className="auth-footer">
          Don't have an account?{' '}
          <button type="button" onClick={onSwitchToRegister}>Sign up</button>
        </div>
      </div>
    </div>
  );
}

export default LoginPage;

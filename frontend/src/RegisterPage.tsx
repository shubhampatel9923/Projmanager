import { useState } from 'react';
import api from './api';
import InteractiveBg from './InteractiveBg';
import TypeWriter from './TypeWriter';
import { triggerConfetti } from './confetti';
import './auth.css';

interface RegisterForm {
  username: string;
  fullname: string;
  email: string;
  password: string;
}

interface RegisterPageProps {
  onSwitchToLogin: () => void;
}

function RegisterPage({ onSwitchToLogin }: RegisterPageProps) {
  const [form, setForm] = useState<RegisterForm>({
    username: '',
    fullname: '',
    email: '',
    password: '',
  });
  const [showPassword, setShowPassword] = useState(false);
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
      const res = await api.post('/auth/register', form);
      setMessage(res.data.message || 'Registration successful! Check your email.');
      setIsError(false);
      triggerConfetti();
      setForm({ username: '', fullname: '', email: '', password: '' });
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
              <path strokeLinecap="round" strokeLinejoin="round" d="M18 7.5v3m0 0v3m0-3h3m-3 0h-3m-2.25-4.125a3.375 3.375 0 1 1-6.75 0 3.375 3.375 0 0 1 6.75 0ZM3 19.235v-.11a6.375 6.375 0 0 1 12.75 0v.109A12.318 12.318 0 0 1 9.374 21c-2.331 0-4.512-.645-6.374-1.766Z" />
            </svg>
          </div>
          <h1><TypeWriter text="Create account" /></h1>
          <p>Get started with your free workspace</p>
        </div>

        <form className="auth-form" onSubmit={handleSubmit}>
          <div className="float-field">
            <input id="reg-username" name="username" type="text" placeholder="Username" value={form.username} onChange={handleChange} autoComplete="username" required />
            <label className="float-label" htmlFor="reg-username">Username</label>
          </div>

          <div className="float-field">
            <input id="reg-fullname" name="fullname" type="text" placeholder="Full name" value={form.fullname} onChange={handleChange} autoComplete="name" required />
            <label className="float-label" htmlFor="reg-fullname">Full name</label>
          </div>

          <div className="float-field">
            <input id="reg-email" name="email" type="email" placeholder="Email" value={form.email} onChange={handleChange} autoComplete="email" required />
            <label className="float-label" htmlFor="reg-email">Email address</label>
          </div>

          <div className="float-field float-field--pw">
            <input id="reg-password" name="password" type={showPassword ? 'text' : 'password'} placeholder="Password" value={form.password} onChange={handleChange} autoComplete="new-password" required />
            <label className="float-label" htmlFor="reg-password">Password</label>
            <button type="button" className="pw-toggle" onClick={() => setShowPassword(!showPassword)} aria-label={showPassword ? 'Hide password' : 'Show password'}>
              {showPassword ? (
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M3.98 8.223A10.477 10.477 0 0 0 1.934 12c1.292 4.338 5.31 7.5 10.066 7.5.993 0 1.953-.138 2.863-.395M6.228 6.228A10.451 10.451 0 0 1 12 4.5c4.756 0 8.773 3.162 10.065 7.498a10.522 10.522 0 0 1-4.293 5.774M6.228 6.228 3 3m3.228 3.228 3.65 3.65m7.894 7.894L21 21m-3.228-3.228-3.65-3.65m0 0a3 3 0 1 0-4.243-4.243m4.242 4.242L9.88 9.88" /></svg>
              ) : (
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 0 1 0-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178Z" /><path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" /></svg>
              )}
            </button>
          </div>

          <button type="submit" className="auth-btn" disabled={loading}>
            {loading ? <div className="btn-spinner" /> : <span>Create account</span>}
          </button>

          {message && (
            <div className={`auth-message ${isError ? 'error' : 'success'}`}>{message}</div>
          )}
        </form>

        <div className="auth-divider"><span>or</span></div>
        <div className="auth-footer">
          Already have an account?{' '}
          <button type="button" onClick={onSwitchToLogin}>Sign in</button>
        </div>
      </div>
    </div>
  );
}

export default RegisterPage;

import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { LockKeyhole, Mail } from 'lucide-react';
import Alert from '../components/ui/Alert.jsx';
import { loginUser } from '../features/auth/authSlice.js';

export default function Login() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, error } = useSelector((state) => state.auth);
  const [form, setForm] = useState({ email: '', password: '' });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const result = await dispatch(loginUser(form));
    if (loginUser.fulfilled.match(result)) {
      navigate(result.payload.user?.role === 'owner' ? '/dashboard' : '/');
    }
  };

  return (
    <section className="auth-section">
      <div className="auth-card glass-card">
        <span className="auth-icon"><LockKeyhole /></span>
        <h1>Owner Login</h1>
        <p>Login to view contact messages and manage incoming portfolio leads.</p>
        {error && <Alert type="error">{error}</Alert>}
        <form onSubmit={handleSubmit} className="auth-form">
          <label>
            Email
            <div className="input-icon"><Mail size={18} /><input name="email" type="email" value={form.email} onChange={handleChange} required /></div>
          </label>
          <label>
            Password
            <div className="input-icon"><LockKeyhole size={18} /><input name="password" type="password" value={form.password} onChange={handleChange} required /></div>
          </label>
          <button className="btn btn-primary" disabled={loading}>{loading ? 'Logging in...' : 'Login'}</button>
        </form>
        <p className="auth-switch">Need an account? <Link to="/signup">Create one</Link></p>
        <p className="demo-note">Demo owner: owner@example.com / Owner@12345</p>
      </div>
    </section>
  );
}

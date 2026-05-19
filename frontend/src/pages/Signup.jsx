import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { KeyRound, Mail, UserRound } from 'lucide-react';
import Alert from '../components/ui/Alert.jsx';
import { signupUser } from '../features/auth/authSlice.js';

export default function Signup() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, error } = useSelector((state) => state.auth);
  const [form, setForm] = useState({ name: '', email: '', password: '', ownerCode: '' });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const result = await dispatch(signupUser(form));
    if (signupUser.fulfilled.match(result)) {
      navigate(result.payload.user?.role === 'owner' ? '/dashboard' : '/');
    }
  };

  return (
    <section className="auth-section">
      <div className="auth-card glass-card">
        <span className="auth-icon"><UserRound /></span>
        <h1>Create Account</h1>
        <p>Signup is included for future expansion. Owner dashboard needs the correct owner code.</p>
        {error && <Alert type="error">{error}</Alert>}
        <form onSubmit={handleSubmit} className="auth-form">
          <label>
            Name
            <div className="input-icon"><UserRound size={18} /><input name="name" value={form.name} onChange={handleChange} required /></div>
          </label>
          <label>
            Email
            <div className="input-icon"><Mail size={18} /><input name="email" type="email" value={form.email} onChange={handleChange} required /></div>
          </label>
          <label>
            Password
            <div className="input-icon"><KeyRound size={18} /><input name="password" type="password" minLength="8" value={form.password} onChange={handleChange} required /></div>
          </label>
          <label>
            Owner code <span className="muted-text">optional</span>
            <input name="ownerCode" value={form.ownerCode} onChange={handleChange} placeholder="Only for portfolio owner" />
          </label>
          <button className="btn btn-primary" disabled={loading}>{loading ? 'Creating...' : 'Create account'}</button>
        </form>
        <p className="auth-switch">Already registered? <Link to="/login">Login</Link></p>
      </div>
    </section>
  );
}

import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import '../styles/register.css';

export default function RegisterPage() {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [address, setAddress] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }
    setLoading(true);
    setError('');

    try {
      const { error: authError } = await supabase.auth.signUp({
        email,
        password,
        options: { data: { full_name: fullName, address } },
      });
      if (authError) throw authError;
      setSuccess(true);
      setTimeout(() => navigate('/'), 2000);
    } catch (err: any) {
      setError(err.message || 'Registration failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="register-page">
      <div className="register-container text-center">
        <img src="/imgs/logo.png" alt="Logo" />
        <h1>Create Account</h1>
        {error && <div className="register-error">{error}</div>}
        {success && (
          <div className="register-success">
            Account created in Supabase! <Link to="/" className="alert-link">Sign in now &rarr;</Link>
            <br /><small>Redirecting automatically...</small>
          </div>
        )}
        {!success && (
          <form onSubmit={handleSubmit}>
            <div className="reg-form-group">
              <label htmlFor="fullName">Full Name</label>
              <input type="text" id="fullName" placeholder="John Doe" required value={fullName} onChange={e => setFullName(e.target.value)} />
            </div>
            <div className="reg-form-group">
              <label htmlFor="email">Email Address</label>
              <input type="email" id="email" placeholder="example@email.com" required value={email} onChange={e => setEmail(e.target.value)} />
            </div>
            <div className="reg-form-group">
              <label htmlFor="password">Password</label>
              <input type="password" id="password" placeholder="At least 6 characters" required minLength={6} value={password} onChange={e => setPassword(e.target.value)} />
            </div>
            <div className="reg-form-group">
              <label htmlFor="confirmPassword">Confirm Password</label>
              <input type="password" id="confirmPassword" placeholder="Re-enter your password" required value={confirmPassword} onChange={e => setConfirmPassword(e.target.value)} />
            </div>
            <div className="reg-form-group">
              <label htmlFor="address">Address</label>
              <textarea id="address" placeholder="Street, City, Province, ZIP" rows={3} required value={address} onChange={e => setAddress(e.target.value)} />
            </div>
            <button type="submit" className="btn-register" disabled={loading}>
              {loading ? 'Creating Account...' : 'Create Account'}
            </button>
          </form>
        )}
        <hr className="divider" />
        <p className="login-link-text">Already have an account? <Link to="/">Sign in</Link></p>
      </div>
    </div>
  );
}

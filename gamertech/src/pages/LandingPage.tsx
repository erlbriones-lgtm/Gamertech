import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import '../styles/landing.css';

export default function LandingPage() {
  const [modalOpen, setModalOpen] = useState(false);
  const [loginMode, setLoginMode] = useState<'staff' | 'user'>('staff');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [status, setStatus] = useState('');
  const [loading, setLoading] = useState(false);

  // Typewriter effect state
  const [typedText, setTypedText] = useState('');
  const fullText = "Premium Gaming Laptops for the Ultimate Experience";

  const { login } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  useEffect(() => {
    let i = 0;
    const timer = setInterval(() => {
      setTypedText(fullText.slice(0, i));
      i++;
      if (i > fullText.length) clearInterval(timer);
    }, 50);
    return () => clearInterval(timer);
  }, []);

  const resetForm = () => {
    setEmail('');
    setPassword('');
    setError('');
    setStatus('');
  };

  const handleStaffLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setStatus('');

    try {
      const { data, error: fetchError } = await supabase
        .from('staff')
        .select('*')
        .eq('email', email)
        .eq('password', password);

      if (fetchError) throw fetchError;

      if (data && data.length > 0) {
        const matched = data[0];
        login({ email: matched.email, id: matched.id, role: 'staff' });
        setStatus('Staff login successful!');
        showToast('Welcome back, staff!', 'success');
        setTimeout(() => navigate('/staff'), 800);
      } else {
        throw new Error('Invalid credentials');
      }
    } catch {
      setError('Invalid staff credentials or database connection failed.');
    } finally {
      setLoading(false);
    }
  };

  const handleUserLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setStatus('');

    try {
      const { data, error: authError } = await supabase.auth.signInWithPassword({ email, password });
      if (authError) throw authError;
      if (data.user) {
        login({ email: data.user.email || email, role: 'user' });
        setStatus('Login successful!');
        showToast('Welcome back!', 'success');
        setTimeout(() => navigate('/store'), 800);
      }
    } catch (err: any) {
      setError(err.message || 'Invalid credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="landing-page page-transition">
      {/* Scanline Overlay */}
      <div className="scanlines"></div>

      {/* Cyber Grid Floor */}
      <div className="cyber-grid-wrapper">
        <div className="cyber-grid"></div>
      </div>

      {/* Animated Particles and Background */}
      <div className="bg-particles">
        <div className="particle p1"></div>
        <div className="particle p2"></div>
        <div className="particle p3"></div>
        <div className="particle p4"></div>
      </div>

      {/* Floating Geometric Shapes */}
      <div className="floating-shapes">
        <div className="shape shape-triangle"></div>
        <div className="shape shape-circle"></div>
        <div className="shape shape-square"></div>
        <div className="shape shape-cross"></div>
      </div>

      <button className="login-trigger-btn glow-on-hover" onClick={() => { setModalOpen(true); setLoginMode('staff'); resetForm(); }}>
        <span className="btn-content">Staff / Admin Login</span>
      </button>

      <div className={`modal-overlay ${modalOpen ? 'active' : ''}`} onClick={(e) => { if (e.target === e.currentTarget) setModalOpen(false); }}>
        <div className="staff-login-container glass-panel">
          <button className="close-modal" onClick={() => setModalOpen(false)} aria-label="Close">&times;</button>
          <h3 className="glitch-title" data-text={loginMode === 'staff' ? 'Staff Login' : 'User Login'}>
            {loginMode === 'staff' ? 'Staff Login' : 'User Login'}
          </h3>

          <div style={{ display: 'flex', gap: '8px', marginBottom: '20px' }}>
            <button
              onClick={() => { setLoginMode('staff'); resetForm(); }}
              className={`mode-toggle-btn ${loginMode === 'staff' ? 'active' : ''}`}
            >Staff</button>
            <button
              onClick={() => { setLoginMode('user'); resetForm(); }}
              className={`mode-toggle-btn ${loginMode === 'user' ? 'active' : ''}`}
            >User</button>
          </div>

          {status && <div className="login-status-msg">{status}</div>}
          {error && <div className="login-error-msg">{error}</div>}
          <form onSubmit={loginMode === 'staff' ? handleStaffLogin : handleUserLogin}>
            <input type="email" className="cyber-input mb-3" placeholder="Email Address" required value={email} onChange={e => setEmail(e.target.value)} />
            <input type="password" className="cyber-input mb-4" placeholder="Password" required value={password} onChange={e => setPassword(e.target.value)} />
            <button type="submit" className="btn-cyber-solid" disabled={loading} style={{ width: '100%' }}>
              <span className="btn-content">
                {loading ? <span className="loading-spinner"></span> : 'AUTHENTICATE'}
              </span>
            </button>
          </form>

          {loginMode === 'user' && (
            <div className="admin-link-text mt-3">
              No account? <Link to="/register" className="admin-link">Create one</Link>
            </div>
          )}
          {loginMode === 'staff' && (
            <div className="admin-link-text mt-3">
              SuperAdmin? <Link to="/admin" className="admin-link">Login here</Link>
            </div>
          )}
        </div>
      </div>

      <div className="center-content">
        <div className="logo-orb">
          <img src="/imgs/logo.png" alt="GamerTech Logo" className="landing-logo floating-logo" onError={(e) => { e.currentTarget.style.display = 'none'; }} />
        </div>
        <h1 className="welcome-title glitch-text" data-text="GamerTech">GamerTech</h1>
        <p className="welcome-subtitle typewriter-text">
          {typedText}<span className="cursor">|</span>
        </p>
        <div className="cta-wrapper fade-in-up" style={{ animationDelay: '1.5s' }}>
          <Link to="/store" className="btn-cyber-solid btn-lg btn-scan">
            <span className="btn-content">
              INITIATE DEPLOYMENT <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginLeft: '8px' }}><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
            </span>
          </Link>
        </div>
      </div>
    </div>
  );
}


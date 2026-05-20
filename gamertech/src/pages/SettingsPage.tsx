import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { StoreHeader } from '../components/Header';
import '../styles/purchases.css';

export default function SettingsPage() {
  const { user } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [displayName, setDisplayName] = useState(() => {
    return localStorage.getItem('gamertech_display_name') || '';
  });

  useEffect(() => {
    if (!user) navigate('/');
  }, [user, navigate]);

  const handleSave = () => {
    localStorage.setItem('gamertech_display_name', displayName);
    showToast('Settings saved successfully!', 'success');
  };

  return (
    <>
      <StoreHeader />
      <main>
        <div className="settings-container">
          <h1 style={{ color: 'var(--primary)', borderBottom: '1px solid var(--border-light)', paddingBottom: '1rem', marginBottom: '2rem' }}>Account Settings</h1>

          <div style={{ display: 'grid', gap: '2rem' }}>
            <div>
              <h3 style={{ color: 'var(--text-muted)', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '1rem' }}>Profile Information</h3>
              <div className="form-group">
                <label>Email Address</label>
                <input type="text" readOnly disabled style={{ opacity: 0.7 }} value={user?.email || ''} />
              </div>
              <div className="form-group">
                <label>Display Name</label>
                <input
                  type="text"
                  placeholder="Enter your display name..."
                  value={displayName}
                  onChange={e => setDisplayName(e.target.value)}
                />
              </div>
              <div className="form-group">
                <label>Account Role</label>
                <input type="text" readOnly disabled style={{ opacity: 0.7 }} value={user?.role || 'User'} />
              </div>
            </div>
          </div>

          <button className="save-btn" onClick={handleSave}>Save Changes</button>
          <br />
          <Link to="/store" style={{ display: 'inline-block', marginTop: '1.5rem', color: 'var(--text-muted)', textDecoration: 'none', transition: 'color 0.3s' }}>&larr; Back to Shop</Link>
        </div>
      </main>
    </>
  );
}

import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'radial-gradient(circle at center, #1a1a2e 0%, #121212 100%)',
      textAlign: 'center',
      padding: '2rem',
    }}>
      <h1 style={{
        fontFamily: "'Orbitron', sans-serif",
        fontSize: 'clamp(5rem, 15vw, 10rem)',
        fontWeight: 900,
        color: '#00ff88',
        textShadow: '0 0 30px rgba(0,255,136,0.5), 0 0 60px rgba(0,255,136,0.3)',
        margin: 0,
        lineHeight: 1,
        animation: 'glitch 2s infinite',
      }}>
        404
      </h1>
      <p style={{
        fontSize: '1.3rem',
        color: '#b3b3b3',
        margin: '1rem 0 2rem',
        maxWidth: '400px',
      }}>
        This page has disconnected from the server. It might have been moved or doesn't exist.
      </p>
      <Link to="/store" style={{
        display: 'inline-block',
        padding: '14px 40px',
        border: '2px solid #00ff88',
        color: '#00ff88',
        textDecoration: 'none',
        borderRadius: '50px',
        fontWeight: 'bold',
        fontSize: '1.1rem',
        textTransform: 'uppercase',
        letterSpacing: '1px',
        transition: 'all 0.3s ease',
      }}>
        Return to Store
      </Link>
      <style>{`
        @keyframes glitch {
          0%, 90%, 100% { transform: translate(0); }
          92% { transform: translate(-3px, 2px); }
          94% { transform: translate(3px, -2px); }
          96% { transform: translate(-2px, -1px); }
          98% { transform: translate(2px, 1px); }
        }
      `}</style>
    </div>
  );
}

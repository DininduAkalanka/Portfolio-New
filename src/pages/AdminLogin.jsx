import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Lock, ArrowLeft, KeyRound } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';

function AdminLogin() {
  const { login, isAdmin } = usePortfolio();
  const [password, setPassword] = useState('');
  const [error, setError] = useState(false);
  const navigate = useNavigate();

  // Redirect if already logged in
  useEffect(() => {
    if (isAdmin) {
      navigate('/admin/dashboard');
    }
  }, [isAdmin, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const success = await login(password);
    if (success) {
      navigate('/admin/dashboard');
    } else {
      setError(true);
      setPassword('');
      setTimeout(() => setError(false), 3000);
    }
  };

  return (
    <div 
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: 'var(--bg-primary)',
        backgroundImage: 'var(--gradient-mesh)',
        padding: 'var(--space-md)',
        position: 'relative'
      }}
    >
      {/* Decorative Blur Blurs */}
      <div 
        style={{
          position: 'absolute',
          width: '350px',
          height: '350px',
          background: 'radial-gradient(circle, rgba(124,58,237,0.12) 0%, transparent 70%)',
          filter: 'blur(50px)',
          pointerEvents: 'none'
        }} 
      />

      {/* Back to Home Button */}
      <a 
        href="/"
        onClick={(e) => {
          e.preventDefault();
          navigate('/');
        }}
        className="btn btn-secondary btn-sm"
        style={{
          position: 'absolute',
          top: '30px',
          left: '30px',
          display: 'inline-flex',
          alignItems: 'center',
          gap: '6px'
        }}
      >
        <ArrowLeft size={14} /> Back to Site
      </a>

      {/* Login Portal Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="glass-card glow-border"
        style={{
          width: '100%',
          maxWidth: '400px',
          padding: 'var(--space-2xl)',
          borderRadius: 'var(--radius-lg)',
          border: '1px solid rgba(255, 255, 255, 0.04)',
          textAlign: 'center'
        }}
      >
        {/* Portal Icon Lock */}
        <div 
          style={{
            width: '56px',
            height: '56px',
            borderRadius: '50%',
            background: 'var(--gradient-primary)',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'white',
            marginBottom: 'var(--space-lg)',
            boxShadow: 'var(--shadow-glow-purple)'
          }}
        >
          <Lock size={24} />
        </div>

        <h1 style={{ fontSize: 'var(--text-2xl)', fontWeight: 700, marginBottom: '6px' }}>
          Admin Panel
        </h1>
        <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', marginBottom: 'var(--space-2xl)' }}>
          Please input your administrator passcode to access the settings dashboard.
        </p>

        <form onSubmit={handleSubmit}>
          <div className="form-group" style={{ textAlign: 'left', position: 'relative' }}>
            <label htmlFor="login-pass" className="form-label">Administrator Password</label>
            <div style={{ position: 'relative' }}>
              <input
                id="login-pass"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password..."
                className="form-input"
                style={{ paddingLeft: '38px' }}
                required
              />
              <KeyRound 
                size={16} 
                style={{
                  position: 'absolute',
                  left: '12px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  color: 'var(--text-tertiary)'
                }} 
              />
            </div>
          </div>

          {error && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              style={{
                padding: '8px 12px',
                background: 'rgba(239, 68, 68, 0.1)',
                color: 'var(--accent-red)',
                borderRadius: 'var(--radius-md)',
                border: '1px solid rgba(239, 68, 68, 0.2)',
                fontSize: 'var(--text-xs)',
                fontWeight: 500,
                textAlign: 'center',
                marginBottom: 'var(--space-md)'
              }}
            >
              Passcode invalid. Please check and try again.
            </motion.div>
          )}

          <button 
            type="submit" 
            className="btn btn-primary"
            style={{ width: '100%', justifyContent: 'center' }}
          >
            Authenticate Portal
          </button>
        </form>
      </motion.div>
    </div>
  );
}

export default AdminLogin;

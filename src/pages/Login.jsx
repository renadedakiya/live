import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Mail, Lock, User as UserIcon } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import './Login.css';

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  
  const [isEmployer, setIsEmployer] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  // Default login values for demo
  const handleDemoLogin = (role) => {
    setEmail(role === 'employer' ? 'employer@company.com' : 'seeker@user.com');
    setPassword('password123');
    setIsEmployer(role === 'employer');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    const role = isEmployer ? 'employer' : 'seeker';
    const result = await login(email, password, role);

    if (result.success) {
      // Redirect to previous page or dashboard
      const from = location.state?.from?.pathname || '/dashboard';
      navigate(from, { replace: true });
    } else {
      setError(result.error || 'Failed to login');
      setLoading(false);
    }
  };

  return (
    <div className="login-page container flex-center">
      <div className="login-card glass-panel animate-fade-in">
        <div className="login-header text-center">
          <h2>Welcome Back</h2>
          <p>Sign in to access your {isEmployer ? 'employer' : 'job-seeker'} account.</p>
        </div>

        <div className="role-toggle">
          <button 
            className={`role-btn ${!isEmployer ? 'active' : ''}`}
            onClick={() => setIsEmployer(false)}
            type="button"
          >
            Job Seeker
          </button>
          <button 
            className={`role-btn ${isEmployer ? 'active' : ''}`}
            onClick={() => setIsEmployer(true)}
            type="button"
          >
            Employer
          </button>
        </div>

        {error && <div className="error-message">{error}</div>}

        <form onSubmit={handleSubmit} className="login-form">
          <div className="form-group">
            <label>Email Address</label>
            <div className="input-wrapper">
              <Mail size={20} className="input-icon" />
              <input 
                type="email" 
                placeholder="Enter your email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label>Password</label>
            <div className="input-wrapper">
              <Lock size={20} className="input-icon" />
              <input 
                type="password" 
                placeholder="Enter your password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
          </div>

          <button type="submit" className="btn-primary w-100" disabled={loading}>
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>

        <div className="demo-credentials">
          <p>Demo Login (Click to fill):</p>
          <div className="demo-buttons">
            <button onClick={() => handleDemoLogin('seeker')} className="btn-outline">
              <UserIcon size={14} style={{marginRight: '4px'}} /> Seeker
            </button>
            <button onClick={() => handleDemoLogin('employer')} className="btn-outline">
              <UserIcon size={14} style={{marginRight: '4px'}} /> Employer
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;

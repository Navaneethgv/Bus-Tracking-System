import React, { useState, useEffect } from 'react';
import { useHistory } from 'react-router-dom';
import axios from 'axios';
import './AdminLogin.css';
import SessionManager from '../utils/SessionManager';
import SimpleCaptcha from './SimpleCaptcha';

const AdminLogin = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const [showForgotPassword, setShowForgotPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [resetMessage, setResetMessage] = useState(null);
  const [rememberMe, setRememberMe] = useState(false);
  const [passwordStrength, setPasswordStrength] = useState(0);
  const [showPassword, setShowPassword] = useState(false);
  const [captchaVerified, setCaptchaVerified] = useState(false);
  const history = useHistory();
  
  // Check for saved credentials on component mount
  useEffect(() => {
    const savedUsername = localStorage.getItem('savedUsername');
    if (savedUsername) {
      setUsername(savedUsername);
      setRememberMe(true);
    }
  }, []);
  
  // Calculate password strength
  const calculatePasswordStrength = (password) => {
    let strength = 0;
    
    if (password.length >= 8) strength += 1;
    if (/[A-Z]/.test(password)) strength += 1;
    if (/[0-9]/.test(password)) strength += 1;
    if (/[^A-Za-z0-9]/.test(password)) strength += 1;
    
    return strength;
  };
  
  // Update password strength when password changes
  useEffect(() => {
    setPasswordStrength(calculatePasswordStrength(password));
  }, [password]);
  
  // Check for session timeout
  useEffect(() => {
    if (SessionManager.isLoggedIn() && SessionManager.hasSessionTimedOut()) {
      SessionManager.endSession();
      setError('Your session has expired. Please log in again.');
    } else if (SessionManager.isLoggedIn()) {
      SessionManager.updateActivity();
    }
  }, []);
  


  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    
    // Verify captcha before proceeding
    if (!captchaVerified) {
      setError('Please complete the captcha verification first.');
      return;
    }
    
    setLoading(true);

    try {
      const response = await axios.post('http://localhost:8080/api/auth/login', {
        username,
        password
      });

      // Initialize session
      SessionManager.initSession(response.data);
      
      // Handle remember me functionality
      if (rememberMe) {
        localStorage.setItem('savedUsername', username);
      } else {
        localStorage.removeItem('savedUsername');
      }
      
      // Redirect based on role
      if (response.data.isAdmin) {
        history.push('/admin/dashboard');
      } else {
        history.push('/');
        setError('You do not have admin privileges');
      }
    } catch (err) {
      console.error('Login error:', err);
      
      setError('Invalid username or password. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleForgotPassword = async (e) => {
    e.preventDefault();
    setResetMessage(null);
    setLoading(true);
    
    try {
      // In a real application, this would call an API endpoint
      // For demo purposes, we'll just simulate a successful password reset request
      await new Promise(resolve => setTimeout(resolve, 1000)); // Simulate API call
      
      setResetMessage({
        type: 'success',
        text: `Password reset instructions sent to ${email}. Please check your email.`
      });
      setEmail('');
    } catch (err) {
      setResetMessage({
        type: 'error',
        text: 'Failed to process password reset request. Please try again.'
      });
    } finally {
      setLoading(false);
    }
  };
  
  return (
    <div className="admin-login-container">
      <div className="login-card">
        <h2>{showForgotPassword ? 'Reset Password' : 'Admin Login'}</h2>
        {error && !showForgotPassword && <div className="error-message">{error}</div>}
        {resetMessage && showForgotPassword && (
          <div className={`message-box ${resetMessage.type}`}>
            {resetMessage.text}
          </div>
        )}
        
        {!showForgotPassword ? (
          <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="username">Username</label>
            <input
              type="text"
              id="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
              placeholder="Enter your username"
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="password">Password</label>
            <div className="password-input-container">
              <input
                type={showPassword ? "text" : "password"}
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                placeholder="Enter your password"
              />
              <button 
                type="button" 
                className="toggle-password-btn" 
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
            {password && (
              <div className="password-strength">
                <div className="strength-meter">
                  <div 
                    className={`strength-meter-fill strength-${passwordStrength}`} 
                    style={{ width: `${passwordStrength * 25}%` }}
                  ></div>
                </div>
                <div className="strength-text">
                  {passwordStrength === 0 && 'Very weak'}
                  {passwordStrength === 1 && 'Weak'}
                  {passwordStrength === 2 && 'Medium'}
                  {passwordStrength === 3 && 'Strong'}
                  {passwordStrength === 4 && 'Very strong'}
                </div>
              </div>
            )}
          </div>
          
          <div className="form-group checkbox-group">
            <label className="checkbox-label">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
              />
              <span>Remember me</span>
            </label>
          </div>
          
          <SimpleCaptcha onVerify={(verified) => setCaptchaVerified(verified)} />
          
          <div className="login-actions">
            <button 
              type="submit" 
              className="login-button" 
              disabled={loading || !captchaVerified}
             >
               {loading ? 'Logging in...' : 'Login'}
            </button>
            <button type="button" className="forgot-password-button" onClick={() => setShowForgotPassword(true)}>
              Forgot Password?
            </button>
          </div>
        </form>
        ) : (
          <form onSubmit={handleForgotPassword}>
            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <input
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="Enter your email address"
              />
            </div>
            
            <div className="login-actions">
              <button type="submit" className="login-button" disabled={loading}>
                {loading ? 'Processing...' : 'Reset Password'}
              </button>
              <button 
                type="button" 
                className="back-to-login-button"
                onClick={() => {
                  setShowForgotPassword(false);
                  setResetMessage(null);
                }}
              >
                Back to Login
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

export default AdminLogin;
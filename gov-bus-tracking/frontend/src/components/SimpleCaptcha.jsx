import React, { useState, useEffect } from 'react';
import './SimpleCaptcha.css';

const SimpleCaptcha = ({ onVerify }) => {
  const [captchaText, setCaptchaText] = useState('');
  const [userInput, setUserInput] = useState('');
  const [isVerified, setIsVerified] = useState(false);
  const [error, setError] = useState('');

  // Generate a random captcha text
  const generateCaptcha = () => {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789';
    let result = '';
    for (let i = 0; i < 6; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    setCaptchaText(result);
    setUserInput('');
    setIsVerified(false);
    setError('');
  };

  // Initialize captcha on component mount
  useEffect(() => {
    generateCaptcha();
  }, []);

  // Verify the captcha input
  const verifyCaptcha = () => {
    if (userInput.toLowerCase() === captchaText.toLowerCase()) {
      setIsVerified(true);
      setError('');
      onVerify(true);
    } else {
      setError('Incorrect captcha. Please try again.');
      generateCaptcha();
      onVerify(false);
    }
  };

  return (
    <div className="captcha-container">
      <div className="captcha-header">
        <h4>Security Verification</h4>
      </div>
      
      <div className="captcha-box">
        <div className="captcha-text">{captchaText}</div>
        <button 
          type="button" 
          className="refresh-captcha" 
          onClick={generateCaptcha}
          aria-label="Refresh captcha"
        >
          ↻
        </button>
      </div>
      
      <div className="captcha-input-group">
        <input
          type="text"
          value={userInput}
          onChange={(e) => setUserInput(e.target.value)}
          placeholder="Enter the text above"
          className={error ? 'captcha-input error' : 'captcha-input'}
        />
        <button 
          type="button" 
          className="verify-button"
          onClick={verifyCaptcha}
        >
          Verify
        </button>
      </div>
      
      {error && <div className="captcha-error">{error}</div>}
      {isVerified && <div className="captcha-success">Verification successful!</div>}
    </div>
  );
};

export default SimpleCaptcha;
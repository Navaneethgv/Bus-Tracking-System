import React, { useState, useEffect } from 'react';
import './LoginHistory.css';

const LoginHistory = () => {
  const [loginHistory, setLoginHistory] = useState([]);

  useEffect(() => {
    // Load login history from localStorage
    const history = JSON.parse(localStorage.getItem('loginHistory') || '[]');
    setLoginHistory(history);
  }, []);

  const clearHistory = () => {
    localStorage.removeItem('loginHistory');
    setLoginHistory([]);
  };

  return (
    <div className="login-history">
      <div className="history-header">
        <h3>Login History</h3>
        {loginHistory.length > 0 && (
          <button className="clear-history-btn" onClick={clearHistory}>
            Clear History
          </button>
        )}
      </div>

      {loginHistory.length === 0 ? (
        <p className="no-history">No login history available</p>
      ) : (
        <div className="history-list">
          {loginHistory.map((entry, index) => (
            <div key={index} className="history-item">
              <div className="history-details">
                <span className="history-username">{entry.username}</span>
                <span className="history-date">{new Date(entry.timestamp).toLocaleString()}</span>
              </div>
              <span className={`history-status ${entry.success ? 'success' : 'failed'}`}>
                {entry.success ? 'Success' : 'Failed'}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default LoginHistory;
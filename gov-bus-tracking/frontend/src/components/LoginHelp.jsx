import React from 'react';
import './LoginHelp.css';

const LoginHelp = () => {
  return (
    <div className="login-help">
      <h3>Default Credentials</h3>
      <div className="credentials-container">
        <div className="credential-card">
          <h4>Admin User</h4>
          <p><strong>Username:</strong> admin</p>
          <p><strong>Password:</strong> admin123</p>
        </div>
        <div className="credential-card">
          <h4>Regular User</h4>
          <p><strong>Username:</strong> user</p>
          <p><strong>Password:</strong> user123</p>
        </div>
      </div>
      <p className="help-note">These are the default credentials for demonstration purposes only.</p>
    </div>
  );
};

export default LoginHelp;
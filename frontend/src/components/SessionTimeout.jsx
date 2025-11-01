import { useEffect, useState } from 'react';
import { useHistory } from 'react-router-dom';
import SessionManager from '../utils/SessionManager';

/**
 * SessionTimeout component
 * Monitors user activity and handles session timeouts
 * This component should be included in App.js to provide global session management
 */
const SessionTimeout = () => {
  const history = useHistory();
  const [lastActivity, setLastActivity] = useState(Date.now());
  
  // Update activity timestamp on user interactions
  useEffect(() => {
    const updateActivity = () => {
      setLastActivity(Date.now());
      SessionManager.updateActivity();
    };
    
    // Add event listeners for user activity
    window.addEventListener('mousemove', updateActivity);
    window.addEventListener('keydown', updateActivity);
    window.addEventListener('click', updateActivity);
    window.addEventListener('scroll', updateActivity);
    
    return () => {
      // Clean up event listeners
      window.removeEventListener('mousemove', updateActivity);
      window.removeEventListener('keydown', updateActivity);
      window.removeEventListener('click', updateActivity);
      window.removeEventListener('scroll', updateActivity);
    };
  }, []);
  
  // Check for session timeout periodically
  useEffect(() => {
    const checkTimeout = () => {
      if (SessionManager.isLoggedIn() && SessionManager.hasSessionTimedOut()) {
        // End session and redirect to login page
        SessionManager.endSession();
        history.push('/admin/login');
        alert('Your session has expired due to inactivity. Please log in again.');
      }
    };
    
    // Check every minute
    const interval = setInterval(checkTimeout, 60000);
    
    return () => clearInterval(interval);
  }, [history]);
  
  // This component doesn't render anything
  return null;
};

export default SessionTimeout;
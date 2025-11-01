/**
 * SessionManager.js
 * Utility for managing user sessions, timeouts, and authentication state
 */

const SESSION_TIMEOUT = 30 * 60 * 1000; // 30 minutes in milliseconds

const SessionManager = {
  /**
   * Initialize a new user session
   * @param {Object} userData - The user data to store
   */
  initSession: (userData) => {
    localStorage.setItem('user', JSON.stringify(userData));
    localStorage.setItem('lastActivityTime', Date.now().toString());
  },

  /**
   * Update the last activity timestamp
   */
  updateActivity: () => {
    if (SessionManager.isLoggedIn()) {
      localStorage.setItem('lastActivityTime', Date.now().toString());
    }
  },

  /**
   * Check if the current session has timed out
   * @returns {boolean} True if session has timed out
   */
  hasSessionTimedOut: () => {
    const lastActivity = localStorage.getItem('lastActivityTime');
    if (!lastActivity) return false;
    
    const inactiveTime = Date.now() - parseInt(lastActivity, 10);
    return inactiveTime > SESSION_TIMEOUT;
  },

  /**
   * Check if a user is currently logged in
   * @returns {boolean} True if user is logged in
   */
  isLoggedIn: () => {
    return localStorage.getItem('user') !== null;
  },

  /**
   * Get the current user data
   * @returns {Object|null} User data or null if not logged in
   */
  getCurrentUser: () => {
    const userData = localStorage.getItem('user');
    return userData ? JSON.parse(userData) : null;
  },

  /**
   * End the current session
   */
  endSession: () => {
    localStorage.removeItem('user');
    localStorage.removeItem('lastActivityTime');
  },

  /**
   * Check if the current user is an admin
   * @returns {boolean} True if user is an admin
   */
  isAdmin: () => {
    const user = SessionManager.getCurrentUser();
    return user ? user.isAdmin : false;
  },

  /**
   * Add a login record to history
   * @param {string} username - The username that attempted login
   * @param {boolean} success - Whether the login was successful
   */
  addLoginRecord: (username, success) => {
    const history = JSON.parse(localStorage.getItem('loginHistory') || '[]');
    history.unshift({
      username: username || 'Unknown',
      timestamp: Date.now(),
      success
    });
    
    // Keep only the last 10 entries
    if (history.length > 10) history.pop();
    localStorage.setItem('loginHistory', JSON.stringify(history));
  }
};

export default SessionManager;
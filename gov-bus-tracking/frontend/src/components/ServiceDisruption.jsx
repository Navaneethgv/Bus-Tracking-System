import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './ServiceDisruption.css';

const ServiceDisruption = () => {
  const [disruptions, setDisruptions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filter, setFilter] = useState('all');
  const [sortBy, setSortBy] = useState('severity');
  const [showNotifications, setShowNotifications] = useState(true);

  useEffect(() => {
    // In a real application, this would fetch from a backend API
    // For demo purposes, we'll simulate disruption data
    const fetchDisruptions = () => {
      setLoading(true);
      try {
        // Simulated disruption data with enhanced features
        const mockDisruptions = [
          {
            id: 'D001',
            busId: 'BUS002',
            type: 'Delay',
            severity: 'medium',
            reason: 'Traffic congestion',
            description: 'Heavy traffic due to ongoing construction on Main Street causing delays',
            estimatedResolution: '30 minutes',
            affectedStops: ['City Center', 'University Campus'],
            alternativeRoutes: ['BUS001', 'BUS003'],
            lastUpdated: '10 minutes ago',
            impactScore: 6,
            passengersAffected: 150,
            status: 'active',
            location: { lat: 40.7128, lng: -74.0060 },
            updates: [
              { time: '10 minutes ago', message: 'Delay increased to 30 minutes' },
              { time: '25 minutes ago', message: 'Initial delay reported' }
            ]
          },
          {
            id: 'D002',
            busId: 'BUS003',
            type: 'Detour',
            severity: 'high',
            reason: 'Road construction',
            description: 'Emergency road repairs on Oak Avenue requiring route detour',
            estimatedResolution: '2 hours',
            affectedStops: ['Shopping Mall', 'Central Park'],
            alternativeRoutes: ['BUS001'],
            lastUpdated: '25 minutes ago',
            impactScore: 8,
            passengersAffected: 200,
            status: 'active',
            location: { lat: 40.7589, lng: -73.9851 },
            updates: [
              { time: '25 minutes ago', message: 'Detour route activated' }
            ]
          },
          {
            id: 'D003',
            busId: 'BUS001',
            type: 'Service Alert',
            severity: 'low',
            reason: 'Schedule adjustment',
            description: 'Minor schedule adjustments due to driver change',
            estimatedResolution: '15 minutes',
            affectedStops: ['Downtown Terminal'],
            alternativeRoutes: [],
            lastUpdated: '5 minutes ago',
            impactScore: 3,
            passengersAffected: 50,
            status: 'resolving',
            location: { lat: 40.7505, lng: -73.9934 },
            updates: [
              { time: '5 minutes ago', message: 'New driver assigned, service resuming' }
            ]
          }
        ];
        
        setDisruptions(mockDisruptions);
        setLoading(false);
      } catch (err) {
        setError('Failed to load service disruption information');
        setLoading(false);
      }
    };

    fetchDisruptions();
    // In a real app, you might want to refresh this data periodically
    const intervalId = setInterval(fetchDisruptions, 300000); // every 5 minutes
    
    return () => clearInterval(intervalId);
  }, []);

  // Filter and sort disruptions
  const filteredDisruptions = disruptions
    .filter(disruption => {
      if (filter === 'all') return true;
      if (filter === 'high') return disruption.severity === 'high';
      if (filter === 'active') return disruption.status === 'active';
      return disruption.type.toLowerCase() === filter;
    })
    .sort((a, b) => {
      if (sortBy === 'severity') {
        const severityOrder = { high: 3, medium: 2, low: 1 };
        return severityOrder[b.severity] - severityOrder[a.severity];
      }
      if (sortBy === 'impact') return b.impactScore - a.impactScore;
      if (sortBy === 'time') return new Date(b.lastUpdated) - new Date(a.lastUpdated);
      return 0;
    });

  const getSeverityIcon = (severity) => {
    switch (severity) {
      case 'high': return '🚨';
      case 'medium': return '⚠️';
      case 'low': return 'ℹ️';
      default: return '📢';
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return '#e74c3c';
      case 'resolving': return '#f39c12';
      case 'resolved': return '#27ae60';
      default: return '#95a5a6';
    }
  };

  if (loading) return (
    <div className="loading-container">
      <div className="loading-spinner"></div>
      <p>Loading service disruptions...</p>
    </div>
  );
  
  if (error) return <div className="error-container">{error}</div>;

  return (
    <div className="service-disruption-container">
      <div className="disruption-header-section">
        <div className="header-content">
          <h2>
            <span className="header-icon">🚌</span>
            Service Disruptions
            <span className="disruption-count">{filteredDisruptions.length}</span>
          </h2>
          <div className="header-stats">
            <div className="stat-item">
              <span className="stat-number">{disruptions.filter(d => d.severity === 'high').length}</span>
              <span className="stat-label">High Priority</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">{disruptions.reduce((sum, d) => sum + d.passengersAffected, 0)}</span>
              <span className="stat-label">Passengers Affected</span>
            </div>
          </div>
        </div>
        
        <div className="controls-section">
          <div className="filter-controls">
            <label>Filter by:</label>
            <select value={filter} onChange={(e) => setFilter(e.target.value)} className="filter-select">
              <option value="all">All Disruptions</option>
              <option value="high">High Severity</option>
              <option value="active">Active Only</option>
              <option value="delay">Delays</option>
              <option value="detour">Detours</option>
              <option value="service alert">Service Alerts</option>
            </select>
          </div>
          
          <div className="sort-controls">
            <label>Sort by:</label>
            <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} className="sort-select">
              <option value="severity">Severity</option>
              <option value="impact">Impact Score</option>
              <option value="time">Last Updated</option>
            </select>
          </div>
          
          <button 
            className={`notification-toggle ${showNotifications ? 'active' : ''}`}
            onClick={() => setShowNotifications(!showNotifications)}
            title="Toggle notifications"
          >
            🔔
          </button>
        </div>
      </div>

      {filteredDisruptions.length === 0 ? (
        <div className="no-disruptions">
          <div className="no-disruptions-icon">✅</div>
          <h3>No Service Disruptions</h3>
          <p>All services are running normally</p>
        </div>
      ) : (
        <div className="disruption-grid">
          {filteredDisruptions.map(disruption => (
            <div key={disruption.id} className={`disruption-card ${disruption.type.toLowerCase().replace(' ', '-')} severity-${disruption.severity}`}>
              <div className="disruption-header">
                <div className="header-left">
                  <span className="severity-icon">{getSeverityIcon(disruption.severity)}</span>
                  <div className="header-info">
                    <h3>{disruption.type}: Bus {disruption.busId}</h3>
                    <div className="status-indicator">
                      <span 
                        className="status-dot" 
                        style={{ backgroundColor: getStatusColor(disruption.status) }}
                      ></span>
                      <span className="status-text">{disruption.status.toUpperCase()}</span>
                    </div>
                  </div>
                </div>
                <div className="header-right">
                  <div className="impact-score">
                    <span className="score-number">{disruption.impactScore}</span>
                    <span className="score-label">Impact</span>
                  </div>
                  <span className="last-updated">Updated: {disruption.lastUpdated}</span>
                </div>
              </div>
              
              <div className="disruption-content">
                <div className="main-info">
                  <p className="description">{disruption.description}</p>
                  <div className="key-details">
                    <div className="detail-item">
                      <span className="detail-icon">⏱️</span>
                      <span><strong>Resolution:</strong> {disruption.estimatedResolution}</span>
                    </div>
                    <div className="detail-item">
                      <span className="detail-icon">👥</span>
                      <span><strong>Passengers Affected:</strong> {disruption.passengersAffected}</span>
                    </div>
                  </div>
                </div>
                
                <div className="affected-stops">
                  <h4>📍 Affected Stops</h4>
                  <div className="stops-grid">
                    {disruption.affectedStops.map((stop, index) => (
                      <span key={index} className="stop-chip">{stop}</span>
                    ))}
                  </div>
                </div>
                
                {disruption.alternativeRoutes && disruption.alternativeRoutes.length > 0 && (
                  <div className="alternative-routes">
                    <h4>🔄 Alternative Routes</h4>
                    <div className="route-buttons">
                      {disruption.alternativeRoutes.map((route, index) => (
                        <Link key={index} to={`/route/${route}`} className="alt-route-btn">
                          <span className="route-icon">🚌</span>
                          {route}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
                
                {disruption.updates && disruption.updates.length > 0 && (
                  <div className="recent-updates">
                    <h4>📢 Recent Updates</h4>
                    <div className="updates-list">
                      {disruption.updates.slice(0, 2).map((update, index) => (
                        <div key={index} className="update-item">
                          <span className="update-time">{update.time}</span>
                          <span className="update-message">{update.message}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
              
              <div className="disruption-actions">
                <Link to={`/route/${disruption.busId}`} className="action-btn primary">
                  <span className="btn-icon">🗺️</span>
                  Route Details
                </Link>
                <Link to="/map" className="action-btn secondary">
                  <span className="btn-icon">📍</span>
                  View on Map
                </Link>
                <button className="action-btn tertiary" onClick={() => alert('Notification set!')}>
                  <span className="btn-icon">🔔</span>
                  Notify Me
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
      
      <div className="disruption-footer">
        <p className="auto-refresh-info">
          <span className="refresh-icon">🔄</span>
          Auto-refreshing every 5 minutes
        </p>
        <button className="refresh-btn" onClick={() => window.location.reload()}>
          Refresh Now
        </button>
      </div>
    </div>
  );
};

export default ServiceDisruption;
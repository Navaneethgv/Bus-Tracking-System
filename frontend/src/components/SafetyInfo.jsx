import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './SafetyInfo.css';

const SafetyInfo = () => {
  const [activeTab, setActiveTab] = useState('safety');
  const [searchTerm, setSearchTerm] = useState('');
  const [favoriteContacts, setFavoriteContacts] = useState([]);
  const [showEmergencyModal, setShowEmergencyModal] = useState(false);
  const [incidentReport, setIncidentReport] = useState({
    type: '',
    description: '',
    location: '',
    time: ''
  });

  const emergencyContacts = [
    { 
      id: 1,
      name: 'Transit Police', 
      number: '555-TRANSIT',
      description: '24/7 security and safety assistance',
      icon: '🚔',
      priority: 'high'
    },
    { 
      id: 2,
      name: 'Customer Service', 
      number: '555-BUS-HELP',
      description: 'General inquiries and assistance',
      icon: '📞',
      priority: 'medium'
    },
    { 
      id: 3,
      name: 'Emergency Services', 
      number: '911',
      description: 'Life-threatening emergencies only',
      icon: '🚨',
      priority: 'critical'
    },
    {
      id: 4,
      name: 'Accessibility Support',
      number: '555-ACCESS',
      description: 'Special assistance and accessibility services',
      icon: '♿',
      priority: 'medium'
    }
  ];

  const safetyTips = [
    {
      id: 1,
      category: 'Boarding',
      tip: 'Always stand behind the yellow line while waiting for the bus',
      icon: '⚠️',
      importance: 'high'
    },
    {
      id: 2,
      category: 'Onboard',
      tip: 'Hold onto handrails when standing on a moving bus',
      icon: '🤝',
      importance: 'high'
    },
    {
      id: 3,
      category: 'Security',
      tip: 'Keep your belongings secure and close to you at all times',
      icon: '👜',
      importance: 'medium'
    },
    {
      id: 4,
      category: 'Security',
      tip: 'Report any suspicious activity to the bus driver or transit police',
      icon: '👁️',
      importance: 'high'
    },
    {
      id: 5,
      category: 'General',
      tip: 'Be aware of your surroundings, especially at night',
      icon: '🌙',
      importance: 'high'
    },
    {
      id: 6,
      category: 'Boarding',
      tip: 'Wait for the bus to come to a complete stop before approaching it',
      icon: '🛑',
      importance: 'critical'
    },
    {
      id: 7,
      category: 'General',
      tip: 'Use designated crosswalks when crossing streets to reach bus stops',
      icon: '🚶',
      importance: 'medium'
    }
  ];

  const accessibilityInfo = [
    {
      id: 1,
      feature: 'Wheelchair Accessibility',
      description: 'All buses are equipped with wheelchair ramps and priority seating',
      icon: '♿',
      availability: '100%'
    },
    {
      id: 2,
      feature: 'Service Animals',
      description: 'Service animals are welcome on all transit vehicles',
      icon: '🐕‍🦺',
      availability: '100%'
    },
    {
      id: 3,
      feature: 'Audio Announcements',
      description: 'Audio announcements are available for stop information',
      icon: '🔊',
      availability: '95%'
    },
    {
      id: 4,
      feature: 'Request Stop Service',
      description: 'Request stop service is available for passengers with disabilities',
      icon: '🛑',
      availability: '100%'
    },
    {
      id: 5,
      feature: 'Braille Signage',
      description: 'Braille signage is available at major transit stops',
      icon: '👆',
      availability: '80%'
    },
    {
      id: 6,
      feature: 'Visual Displays',
      description: 'LED displays show route and stop information',
      icon: '📺',
      availability: '90%'
    }
  ];

  const incidentTypes = [
    'Safety Concern',
    'Accessibility Issue',
    'Vehicle Problem',
    'Driver Behavior',
    'Passenger Incident',
    'Infrastructure Issue',
    'Other'
  ];

  const filteredTips = safetyTips.filter(tip => 
    tip.tip.toLowerCase().includes(searchTerm.toLowerCase()) ||
    tip.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const toggleFavorite = (contactId) => {
    setFavoriteContacts(prev => 
      prev.includes(contactId) 
        ? prev.filter(id => id !== contactId)
        : [...prev, contactId]
    );
  };

  const handleIncidentSubmit = (e) => {
    e.preventDefault();
    // Simulate incident report submission
    alert('Incident report submitted successfully. Reference ID: #' + Math.random().toString(36).substr(2, 9).toUpperCase());
    setIncidentReport({ type: '', description: '', location: '', time: '' });
  };

  return (
    <div className="safety-info-container">
      <div className="safety-header">
        <div className="header-content">
          <h1>
            <span className="header-icon">🛡️</span>
            Safety & Service Information
          </h1>
          <p className="header-subtitle">Your safety and comfort are our top priorities</p>
        </div>
        
        <div className="quick-actions">
          <button 
            className="emergency-btn"
            onClick={() => setShowEmergencyModal(true)}
          >
            <span className="btn-icon">🚨</span>
            Emergency
          </button>
          <div className="search-container">
            <input
              type="text"
              placeholder="Search safety tips..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
            <span className="search-icon">🔍</span>
          </div>
        </div>
      </div>

      <div className="tab-navigation">
        <button 
          className={`tab-btn ${activeTab === 'safety' ? 'active' : ''}`}
          onClick={() => setActiveTab('safety')}
        >
          <span className="tab-icon">⚠️</span>
          Safety Tips
        </button>
        <button 
          className={`tab-btn ${activeTab === 'contacts' ? 'active' : ''}`}
          onClick={() => setActiveTab('contacts')}
        >
          <span className="tab-icon">📞</span>
          Emergency Contacts
        </button>
        <button 
          className={`tab-btn ${activeTab === 'accessibility' ? 'active' : ''}`}
          onClick={() => setActiveTab('accessibility')}
        >
          <span className="tab-icon">♿</span>
          Accessibility
        </button>
        <button 
          className={`tab-btn ${activeTab === 'report' ? 'active' : ''}`}
          onClick={() => setActiveTab('report')}
        >
          <span className="tab-icon">📝</span>
          Report Issue
        </button>
      </div>

      <div className="tab-content">
        {activeTab === 'safety' && (
          <div className="safety-tips-section">
            <div className="section-header">
              <h2>Safety Guidelines</h2>
              <div className="tips-stats">
                <span className="stat">
                  <span className="stat-number">{filteredTips.length}</span>
                  <span className="stat-label">Tips Found</span>
                </span>
              </div>
            </div>
            
            <div className="tips-grid">
              {filteredTips.map((tip) => (
                <div key={tip.id} className={`tip-card importance-${tip.importance}`}>
                  <div className="tip-header">
                    <span className="tip-icon">{tip.icon}</span>
                    <div className="tip-meta">
                      <span className="tip-category">{tip.category}</span>
                      <span className={`importance-badge ${tip.importance}`}>
                        {tip.importance.toUpperCase()}
                      </span>
                    </div>
                  </div>
                  <p className="tip-text">{tip.tip}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'contacts' && (
          <div className="contacts-section">
            <div className="section-header">
              <h2>Emergency Contacts</h2>
              <p className="section-subtitle">Quick access to help when you need it</p>
            </div>
            
            <div className="contacts-grid">
              {emergencyContacts.map((contact) => (
                <div key={contact.id} className={`contact-card priority-${contact.priority}`}>
                  <div className="contact-header">
                    <span className="contact-icon">{contact.icon}</span>
                    <div className="contact-info">
                      <h3>{contact.name}</h3>
                      <p className="contact-description">{contact.description}</p>
                    </div>
                    <button 
                      className={`favorite-btn ${favoriteContacts.includes(contact.id) ? 'active' : ''}`}
                      onClick={() => toggleFavorite(contact.id)}
                    >
                      {favoriteContacts.includes(contact.id) ? '⭐' : '☆'}
                    </button>
                  </div>
                  
                  <div className="contact-actions">
                    <a href={`tel:${contact.number}`} className="call-btn">
                      <span className="btn-icon">📞</span>
                      {contact.number}
                    </a>
                    <button className="sms-btn">
                      <span className="btn-icon">💬</span>
                      Text
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'accessibility' && (
          <div className="accessibility-section">
            <div className="section-header">
              <h2>Accessibility Features</h2>
              <p className="section-subtitle">Ensuring transit access for everyone</p>
            </div>
            
            <div className="accessibility-grid">
              {accessibilityInfo.map((info) => (
                <div key={info.id} className="accessibility-card">
                  <div className="accessibility-header">
                    <span className="accessibility-icon">{info.icon}</span>
                    <div className="accessibility-info">
                      <h3>{info.feature}</h3>
                      <div className="availability-indicator">
                        <div className="availability-bar">
                          <div 
                            className="availability-fill" 
                            style={{ width: info.availability }}
                          ></div>
                        </div>
                        <span className="availability-text">{info.availability} Available</span>
                      </div>
                    </div>
                  </div>
                  <p className="accessibility-description">{info.description}</p>
                  <button className="learn-more-btn">
                    Learn More
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'report' && (
          <div className="report-section">
            <div className="section-header">
              <h2>Report an Issue</h2>
              <p className="section-subtitle">Help us improve our service</p>
            </div>
            
            <form className="incident-form" onSubmit={handleIncidentSubmit}>
              <div className="form-group">
                <label htmlFor="incident-type">Issue Type</label>
                <select 
                  id="incident-type"
                  value={incidentReport.type}
                  onChange={(e) => setIncidentReport({...incidentReport, type: e.target.value})}
                  required
                >
                  <option value="">Select an issue type</option>
                  {incidentTypes.map((type, index) => (
                    <option key={index} value={type}>{type}</option>
                  ))}
                </select>
              </div>
              
              <div className="form-group">
                <label htmlFor="location">Location</label>
                <input
                  type="text"
                  id="location"
                  placeholder="Bus stop, route number, or address"
                  value={incidentReport.location}
                  onChange={(e) => setIncidentReport({...incidentReport, location: e.target.value})}
                  required
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="time">Time of Incident</label>
                <input
                  type="datetime-local"
                  id="time"
                  value={incidentReport.time}
                  onChange={(e) => setIncidentReport({...incidentReport, time: e.target.value})}
                  required
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="description">Description</label>
                <textarea
                  id="description"
                  placeholder="Please provide details about the issue..."
                  value={incidentReport.description}
                  onChange={(e) => setIncidentReport({...incidentReport, description: e.target.value})}
                  rows="4"
                  required
                ></textarea>
              </div>
              
              <button type="submit" className="submit-btn">
                <span className="btn-icon">📤</span>
                Submit Report
              </button>
            </form>
          </div>
        )}
      </div>

      {showEmergencyModal && (
        <div className="emergency-modal-overlay" onClick={() => setShowEmergencyModal(false)}>
          <div className="emergency-modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Emergency Contacts</h3>
              <button 
                className="close-btn"
                onClick={() => setShowEmergencyModal(false)}
              >
                ✕
              </button>
            </div>
            <div className="modal-content">
              {emergencyContacts.filter(c => c.priority === 'critical' || c.priority === 'high').map((contact) => (
                <a 
                  key={contact.id}
                  href={`tel:${contact.number}`} 
                  className="emergency-contact-btn"
                >
                  <span className="contact-icon">{contact.icon}</span>
                  <div className="contact-details">
                    <span className="contact-name">{contact.name}</span>
                    <span className="contact-number">{contact.number}</span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>
      )}

      <div className="navigation-footer">
        <Link to="/" className="nav-btn primary">
          <span className="btn-icon">🚌</span>
          Bus List
        </Link>
        <Link to="/map" className="nav-btn secondary">
          <span className="btn-icon">🗺️</span>
          Live Map
        </Link>
        <Link to="/disruptions" className="nav-btn tertiary">
          <span className="btn-icon">⚠️</span>
          Service Alerts
        </Link>
      </div>
    </div>
  );
};

export default SafetyInfo;
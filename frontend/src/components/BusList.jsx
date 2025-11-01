import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import ServiceDisruption from './ServiceDisruption';
import './BusList.css';

const BusList = () => {
    const [buses, setBuses] = useState([]);
    const [filteredBuses, setFilteredBuses] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');
    const [searchBy, setSearchBy] = useState('id');

    useEffect(() => {
        const fetchBuses = async () => {
            try {
                const response = await axios.get('/api/buses');
                setBuses(response.data);
                setFilteredBuses(response.data);
                setLoading(false);
            } catch (err) {
                console.error('Error fetching buses:', err);
                setError('Failed to load buses. Please try again later.');
                setLoading(false);
            }
        };

        fetchBuses();
    }, []);

    useEffect(() => {
        if (buses.length > 0) {
            const results = buses.filter(bus => {
                if (searchBy === 'id') {
                    return bus.id.toLowerCase().includes(searchTerm.toLowerCase());
                } else if (searchBy === 'status') {
                    return bus.status && bus.status.toLowerCase().includes(searchTerm.toLowerCase());
                }
                return true;
            });
            setFilteredBuses(results);
        }
    }, [searchTerm, searchBy, buses]);

    const handleSearchChange = (e) => {
        setSearchTerm(e.target.value);
    };

    const handleSearchByChange = (e) => {
        setSearchBy(e.target.value);
    };

    if (loading) return <div className="loading-container">Loading buses...</div>;
    if (error) return <div className="error-container">{error}</div>;

    return (
        <div className="bus-list-container">
            <ServiceDisruption />
            <div className="bus-list-header">
                <h2>Available Buses</h2>
                <div className="search-container">
                    <div className="search-controls">
                        <input 
                            type="text" 
                            placeholder="Search buses..." 
                            value={searchTerm} 
                            onChange={handleSearchChange}
                            className="search-input"
                        />
                        <select 
                            value={searchBy} 
                            onChange={handleSearchByChange}
                            className="search-select"
                        >
                            <option value="id">By ID</option>
                            <option value="status">By Status</option>
                        </select>
                    </div>
                </div>
            </div>
            {filteredBuses.length === 0 ? (
                <p className="no-results">No buses found matching your search.</p>
            ) : (
                <div className="bus-grid">
                    {filteredBuses.map(bus => (
                        <div key={bus.id} className="bus-card">
                            <div className="bus-card-header">
                                <div className="bus-icon">🚌</div>
                                <div className="bus-id-section">
                                    <h3 className="bus-id">Bus {bus.id}</h3>
                                    {bus.status && (
                                        <span className={`status-badge status-${bus.status.toLowerCase()}`}>
                                            {bus.status}
                                        </span>
                                    )}
                                </div>
                            </div>
                            
                            <div className="bus-details">
                                <div className="detail-item">
                                    <span className="detail-label">Route:</span>
                                    <span className="detail-value">Route {bus.id}</span>
                                </div>
                                <div className="detail-item">
                                    <span className="detail-label">Capacity:</span>
                                    <span className="detail-value">40 passengers</span>
                                </div>
                                <div className="detail-item">
                                    <span className="detail-label">Next Stop:</span>
                                    <span className="detail-value">Central Station</span>
                                </div>
                            </div>
                            
                            <div className="bus-actions">
                                <Link to={`/route/${bus.id}`} className="action-button primary">
                                    <span className="button-icon">🗺️</span>
                                    View Route
                                </Link>
                                <Link to={`/seats?busId=${bus.id}`} className="action-button secondary">
                                    <span className="button-icon">💺</span>
                                    Check Seats
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>
            )}
            <div className="map-link">
                <Link to="/map" className="map-button">View All Buses on Map</Link>
            </div>
        </div>
    );
};

export default BusList;
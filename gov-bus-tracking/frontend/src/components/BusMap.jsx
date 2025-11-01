import React, { useEffect, useState } from 'react';
import { GoogleMap, Marker, InfoWindow, useJsApiLoader } from '@react-google-maps/api';
import axios from 'axios';
import { Link } from 'react-router-dom';
import './BusMap.css';

const containerStyle = {
    width: '100%',
    height: '600px',
};

const center = {
    lat: 37.7749,
    lng: -122.4194,
};

const BusMap = () => {
    const [buses, setBuses] = useState([]);
    const [filteredBuses, setFilteredBuses] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [selectedBus, setSelectedBus] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');
    const [searchBy, setSearchBy] = useState('id');
    const [mapCenter, setMapCenter] = useState(center);
    
    // For demo purposes, using a placeholder API key
    // In a real application, you would use a valid Google Maps API key
    const { isLoaded } = useJsApiLoader({
        googleMapsApiKey: 'AIzaSyD_placeholder_key_for_demo',
    });

    useEffect(() => {
        // Fetch bus locations from the backend API
        const fetchBuses = async () => {
            try {
                const response = await axios.get('/api/buses');
                setBuses(response.data);
                setFilteredBuses(response.data);
                setLoading(false);
            } catch (err) {
                console.error('Error fetching bus locations:', err);
                setError('Failed to load bus locations. Please try again later.');
                setLoading(false);
            }
        };

        fetchBuses();
        const interval = setInterval(fetchBuses, 10000); // Refresh every 10 seconds

        return () => clearInterval(interval); // Cleanup on unmount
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
            
            // If we have filtered results and the first one has coordinates, center the map there
            if (results.length > 0 && results[0].latitude && results[0].longitude) {
                setMapCenter({
                    lat: results[0].latitude,
                    lng: results[0].longitude
                });
            }
        }
    }, [searchTerm, searchBy, buses]);
    
    const handleSearchChange = (e) => {
        setSearchTerm(e.target.value);
    };
    
    const handleSearchByChange = (e) => {
        setSearchBy(e.target.value);
    };

    const handleMarkerClick = (bus) => {
        setSelectedBus(bus);
    };

    if (loading) return <div className="loading-container">Loading bus locations...</div>;
    if (error) return <div className="error-container">{error}</div>;
    if (!isLoaded) return <div className="loading-container">Loading Google Maps...</div>;

    return (
        <div className="map-container">
            <div className="map-header">
                <h2>Live Bus Tracking</h2>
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
                <div className="map-navigation">
                    <Link to="/" className="back-button">Back to Bus List</Link>
                </div>
            </div>
            
            <div className="bus-count">
                <span>{filteredBuses.length} buses found</span>
            </div>
            
            <GoogleMap
                mapContainerStyle={containerStyle}
                center={mapCenter}
                zoom={13}
                options={{
                    streetViewControl: false,
                    mapTypeControl: false,
                }}
            >
                {filteredBuses.map((bus) => (
                    <Marker
                        key={bus.id}
                        position={{ lat: bus.latitude, lng: bus.longitude }}
                        title={`Bus ID: ${bus.id}`}
                        onClick={() => handleMarkerClick(bus)}
                        icon={{
                            path: 'M10,2C6.13,2,3,5.13,3,9c0,5.25,7,13,7,13s7-7.75,7-13C17,5.13,13.87,2,10,2z M10,11.5c-1.38,0-2.5-1.12-2.5-2.5s1.12-2.5,2.5-2.5s2.5,1.12,2.5,2.5S11.38,11.5,10,11.5z',
                            fillColor: bus.status === 'DELAYED' ? '#ff9800' : bus.status === 'ACTIVE' ? '#4caf50' : bus.status === 'MAINTENANCE' ? '#f44336' : '#2196f3',
                            fillOpacity: 1,
                            strokeWeight: 1,
                            strokeColor: '#ffffff',
                            scale: 2,
                            anchor: { x: 10, y: 22 },
                        }}
                    />
                ))}
                
                {selectedBus && (
                    <InfoWindow
                        position={{ lat: selectedBus.latitude, lng: selectedBus.longitude }}
                        onCloseClick={() => setSelectedBus(null)}
                    >
                        <div className="info-window">
                            <h3>Bus {selectedBus.id}</h3>
                            <p>Status: {selectedBus.status || 'Unknown'}</p>
                            <div className="info-window-links">
                                <Link to={`/route/${selectedBus.id}`}>View Route</Link>
                                <Link to={`/seats?busId=${selectedBus.id}`}>Check Seats</Link>
                            </div>
                        </div>
                    </InfoWindow>
                )}
            </GoogleMap>
            
            <div className="map-legend">
                <h4>Legend</h4>
                <div className="legend-item">
                    <span className="legend-color" style={{ backgroundColor: '#4caf50' }}></span>
                    <span>Active</span>
                </div>
                <div className="legend-item">
                    <span className="legend-color" style={{ backgroundColor: '#ff9800' }}></span>
                    <span>Delayed</span>
                </div>
                <div className="legend-item">
                    <span className="legend-color" style={{ backgroundColor: '#f44336' }}></span>
                    <span>Maintenance</span>
                </div>
            </div>
        </div>
    );
};

export default BusMap;
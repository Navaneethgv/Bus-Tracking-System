import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';

const RouteDetails = () => {
    const { id } = useParams();
    const [route, setRoute] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchRouteDetails = async () => {
            try {
                setLoading(true);
                // First, get the bus details
                const busResponse = await axios.get(`/api/buses/${id}`);
                const bus = busResponse.data;
                
                // For now, create a mock route since we don't have a real route API yet
                const mockRoute = {
                    id: bus.id,
                    name: `Route for Bus ${bus.id}`,
                    startPoint: 'Downtown Terminal',
                    endPoint: 'Suburban Mall',
                    estimatedTravelTime: '45 minutes',
                    distance: '12.5 miles',
                    safetyRating: 4.8,
                    lastInspection: '2023-07-15',
                    accessibilityFeatures: ['Wheelchair Ramp', 'Priority Seating', 'Audio Announcements'],
                    stops: [
                        { id: 'stop1', name: 'Downtown Terminal', location: 'Main St & 1st Ave', arrivalTime: '08:00 AM', departureTime: '08:05 AM', amenities: ['Shelter', 'Bench', 'Lighting'] },
                        { id: 'stop2', name: 'City Center', location: 'Market St & 5th Ave', arrivalTime: '08:15 AM', departureTime: '08:18 AM', amenities: ['Shelter', 'Bench', 'Real-time Display'] },
                        { id: 'stop3', name: 'University Campus', location: 'College Blvd & Park St', arrivalTime: '08:30 AM', departureTime: '08:33 AM', amenities: ['Shelter', 'Bench', 'Lighting', 'Security Camera'] },
                        { id: 'stop4', name: 'Suburban Mall', location: 'Retail Dr & Commerce Ave', arrivalTime: '08:45 AM', departureTime: 'End of Route', amenities: ['Shelter', 'Bench', 'Lighting', 'Real-time Display'] }
                    ]
                };
                
                setRoute(mockRoute);
                setLoading(false);
            } catch (err) {
                console.error('Error fetching route details:', err);
                setError('Failed to load route details. Please try again later.');
                setLoading(false);
            }
        };

        fetchRouteDetails();
    }, [id]);

    if (loading) return <div>Loading route details...</div>;
    if (error) return <div className="error">{error}</div>;

    return (
        <div className="route-details-container">
            <h2>Route Details</h2>
            {route ? (
                <div>
                    <h3>Route for Bus: {route.id}</h3>
                    <p>Route Name: {route.name}</p>
                    
                    <div className="route-overview">
                        <div className="route-card">
                            <h4>Route Information</h4>
                            <p><strong>From:</strong> {route.startPoint}</p>
                            <p><strong>To:</strong> {route.endPoint}</p>
                            <p><strong>Estimated Travel Time:</strong> {route.estimatedTravelTime}</p>
                            <p><strong>Total Distance:</strong> {route.distance}</p>
                        </div>
                        
                        <div className="route-card">
                            <h4>Safety & Accessibility</h4>
                            <p><strong>Safety Rating:</strong> {route.safetyRating}/5.0</p>
                            <p><strong>Last Safety Inspection:</strong> {route.lastInspection}</p>
                            <h5>Accessibility Features:</h5>
                            <ul className="features-list">
                                {route.accessibilityFeatures.map((feature, index) => (
                                    <li key={index}>{feature}</li>
                                ))}
                            </ul>
                        </div>
                    </div>
                    
                    <h4>Route Schedule:</h4>
                    <div className="route-timeline">
                        {route.stops.map((stop, index) => (
                            <div key={stop.id} className="timeline-item">
                                <div className="timeline-point"></div>
                                <div className="timeline-content">
                                    <h5>{stop.name}</h5>
                                    <p className="location">{stop.location}</p>
                                    <div className="time-info">
                                        <span><strong>Arrival:</strong> {stop.arrivalTime}</span>
                                        <span><strong>Departure:</strong> {stop.departureTime}</span>
                                    </div>
                                    <div className="amenities">
                                        <strong>Stop Amenities:</strong>
                                        {stop.amenities.map((amenity, i) => (
                                            <span key={i} className="amenity-tag">{amenity}</span>
                                        ))}
                                    </div>
                                </div>
                                {index < route.stops.length - 1 && <div className="timeline-line"></div>}
                            </div>
                        ))}
                    </div>
                </div>
            ) : (
                <p>No route information available for this bus.</p>
            )}
            <div className="navigation-links">
                <Link to="/">Back to Bus List</Link>
                <Link to="/map">View on Map</Link>
            </div>
        </div>
    );
};

export default RouteDetails;
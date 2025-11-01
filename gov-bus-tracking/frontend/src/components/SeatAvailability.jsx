import React, { useState, useEffect } from 'react';
import { useLocation, Link } from 'react-router-dom';
import axios from 'axios';

const SeatAvailability = () => {
    const location = useLocation();
    const queryParams = new URLSearchParams(location.search);
    const busId = queryParams.get('busId');
    
    const [seats, setSeats] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [bus, setBus] = useState(null);

    useEffect(() => {
        if (!busId) {
            setError('No bus ID provided');
            setLoading(false);
            return;
        }
        
        const fetchData = async () => {
            try {
                // First get the bus details
                const busResponse = await axios.get(`http://localhost:8080/api/buses/${busId}`);
                setBus(busResponse.data);
                
                // Generate mock seat data since we don't have a real seats API yet
                const mockSeats = [];
                for (let i = 1; i <= 20; i++) {
                    mockSeats.push({
                        id: `seat-${i}`,
                        number: i,
                        available: Math.random() > 0.3 // 70% chance of being available
                    });
                }
                
                setSeats(mockSeats);
                setLoading(false);
            } catch (err) {
                console.error('Error fetching data:', err);
                setError('Failed to load seat availability. Please try again later.');
                setLoading(false);
            }
        };

        fetchData();
    }, [busId]);

    if (loading) return <div>Loading seat availability...</div>;
    if (error) return <div className="error">{error}</div>;
    if (!busId) return <div>No bus selected. <Link to="/">Return to bus list</Link></div>;

    return (
        <div className="seat-availability-container">
            <h2>Seat Availability for Bus {busId}</h2>
            {bus && <p>Bus Status: {bus.status || 'Unknown'}</p>}
            
            <div className="seat-grid">
                {seats.map((seat) => (
                    <div 
                        key={seat.id} 
                        className={`seat ${seat.available ? 'available' : 'unavailable'}`}
                    >
                        <span className="seat-number">{seat.number}</span>
                        <span className="seat-status">
                            {seat.available ? 'Available' : 'Taken'}
                        </span>
                    </div>
                ))}
            </div>
            
            <div className="navigation-links">
                <Link to="/">Back to Bus List</Link>
                <Link to={`/route/${busId}`}>View Route</Link>
            </div>
        </div>
    );
};

export default SeatAvailability;
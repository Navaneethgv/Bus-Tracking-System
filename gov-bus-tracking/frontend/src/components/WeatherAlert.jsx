import React, { useState, useEffect } from 'react';
import './WeatherAlert.css';

const WeatherAlert = () => {
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showAlert, setShowAlert] = useState(true);

  useEffect(() => {
    // In a real application, this would fetch from a weather API
    // For demo purposes, we'll simulate weather data
    const fetchWeatherData = () => {
      setLoading(true);
      try {
        // Simulated weather data
        const mockWeatherData = {
          temperature: 28,
          condition: 'Rain',
          alerts: [
            {
              type: 'Heavy Rain',
              severity: 'moderate',
              message: 'Heavy rain expected in the downtown area. Buses may experience slight delays.'
            }
          ],
          impactedRoutes: ['BUS001', 'BUS003']
        };
        
        setWeatherData(mockWeatherData);
        setLoading(false);
      } catch (err) {
        setError('Failed to load weather information');
        setLoading(false);
      }
    };

    fetchWeatherData();
    // In a real app, you might want to refresh this data periodically
    const intervalId = setInterval(fetchWeatherData, 300000); // every 5 minutes
    
    return () => clearInterval(intervalId);
  }, []);

  const closeAlert = () => {
    setShowAlert(false);
  };

  if (!showAlert || loading || error || !weatherData || !weatherData.alerts || weatherData.alerts.length === 0) {
    return null;
  }

  return (
    <div className={`weather-alert ${weatherData.alerts[0].severity}`}>
      <div className="alert-content">
        <div className="alert-icon">
          {weatherData.condition === 'Rain' && '🌧️'}
          {weatherData.condition === 'Snow' && '❄️'}
          {weatherData.condition === 'Storm' && '⛈️'}
          {weatherData.condition === 'Fog' && '🌫️'}
          {weatherData.condition === 'Heat' && '🔥'}
        </div>
        <div className="alert-message">
          <h4>{weatherData.alerts[0].type} Alert</h4>
          <p>{weatherData.alerts[0].message}</p>
          {weatherData.impactedRoutes && weatherData.impactedRoutes.length > 0 && (
            <p className="impacted-routes">
              <strong>Impacted Routes:</strong> {weatherData.impactedRoutes.join(', ')}
            </p>
          )}
        </div>
      </div>
      <button className="close-alert" onClick={closeAlert}>×</button>
    </div>
  );
};

export default WeatherAlert;
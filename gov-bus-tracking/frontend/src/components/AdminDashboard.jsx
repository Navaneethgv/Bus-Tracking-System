import React, { useState, useEffect } from 'react';
import { useHistory } from 'react-router-dom';
import axios from 'axios';
import './AdminDashboard.css';

const AdminDashboard = () => {
  const [buses, setBuses] = useState([]);
  const [routes, setRoutes] = useState([]);
  const [stats, setStats] = useState({ totalBuses: 0, totalRoutes: 0 });
  const [activeTab, setActiveTab] = useState('buses');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  // New bus form state
  const [newBus, setNewBus] = useState({
    id: '',
    latitude: 0,
    longitude: 0,
    status: 'ACTIVE'
  });
  
  // New route form state
  const [newRoute, setNewRoute] = useState({
    routeId: '',
    routeName: '',
    stops: []
  });
  
  // New stop form state
  const [newStop, setNewStop] = useState({
    stopId: '',
    stopName: '',
    latitude: 0,
    longitude: 0
  });
  
  const [selectedBus, setSelectedBus] = useState(null);
  const [selectedRoute, setSelectedRoute] = useState(null);
  
  const history = useHistory();
  
  // Check if user is logged in and is admin
  useEffect(() => {
    const user = JSON.parse(localStorage.getItem('user'));
    if (!user || !user.isAdmin) {
      history.push('/admin/login');
    }
  }, [history]);
  
  // Fetch dashboard data
  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setLoading(true);
        const user = JSON.parse(localStorage.getItem('user'));
        
        if (!user) {
          throw new Error('User not authenticated');
        }
        
        const headers = {
          'X-Username': user.username
        };
        
        // Fetch dashboard stats
        const statsResponse = await axios.get('http://localhost:8080/api/admin/dashboard', { headers });
        setStats(statsResponse.data);
        
        // Fetch buses
        const busesResponse = await axios.get('http://localhost:8080/api/admin/buses', { headers });
        setBuses(busesResponse.data);
        setFilteredBuses(busesResponse.data);
        
        // Fetch routes
        const routesResponse = await axios.get('http://localhost:8080/api/admin/routes', { headers });
        setRoutes(routesResponse.data);
        setFilteredRoutes(routesResponse.data);
        
        setLoading(false);
      } catch (err) {
        console.error('Error fetching dashboard data:', err);
        setError('Failed to load dashboard data. Please try again.');
        setLoading(false);
      }
    };
    
    fetchDashboardData();
  }, []);
  
  // Handle adding a new bus
  const handleAddBus = async (e) => {
    e.preventDefault();
    try {
      const user = JSON.parse(localStorage.getItem('user'));
      const headers = {
        'X-Username': user.username
      };
      
      const response = await axios.post('http://localhost:8080/api/buses', newBus, { headers });
      setBuses([...buses, response.data]);
      setStats({ ...stats, totalBuses: stats.totalBuses + 1 });
      setNewBus({ id: '', latitude: 0, longitude: 0, status: 'ACTIVE' });
    } catch (err) {
      console.error('Error adding bus:', err);
      setError('Failed to add bus. Please try again.');
    }
  };
  
  // Handle deleting a bus
  const handleDeleteBus = async (busId) => {
    if (window.confirm(`Are you sure you want to delete bus ${busId}?`)) {
      try {
        const user = JSON.parse(localStorage.getItem('user'));
        const headers = {
          'X-Username': user.username
        };
        
        await axios.delete(`http://localhost:8080/api/buses/${busId}`, { headers });
        const updatedBuses = buses.filter(bus => bus.id !== busId);
        setBuses(updatedBuses);
        setFilteredBuses(filteredBuses.filter(bus => bus.id !== busId));
        setStats({ ...stats, totalBuses: stats.totalBuses - 1 });
      } catch (err) {
        console.error('Error deleting bus:', err);
        setError('Failed to delete bus. Please try again.');
      }
    }
  };
  
  // Handle adding a new route
  const handleAddRoute = async (e) => {
    e.preventDefault();
    try {
      const user = JSON.parse(localStorage.getItem('user'));
      const headers = {
        'X-Username': user.username
      };
      
      const response = await axios.post('http://localhost:8080/api/routes', newRoute, { headers });
      setRoutes([...routes, response.data]);
      setStats({ ...stats, totalRoutes: stats.totalRoutes + 1 });
      setNewRoute({ routeId: '', routeName: '', stops: [] });
    } catch (err) {
      console.error('Error adding route:', err);
      setError('Failed to add route. Please try again.');
    }
  };
  
  // Handle deleting a route
  const handleDeleteRoute = async (routeId) => {
    if (window.confirm(`Are you sure you want to delete route ${routeId}?`)) {
      try {
        const user = JSON.parse(localStorage.getItem('user'));
        const headers = {
          'X-Username': user.username
        };
        
        await axios.delete(`http://localhost:8080/api/routes/${routeId}`, { headers });
        const updatedRoutes = routes.filter(route => route.routeId !== routeId);
        setRoutes(updatedRoutes);
        setFilteredRoutes(filteredRoutes.filter(route => route.routeId !== routeId));
        setStats({ ...stats, totalRoutes: stats.totalRoutes - 1 });
      } catch (err) {
        console.error('Error deleting route:', err);
        setError('Failed to delete route. Please try again.');
      }
    }
  };
  
  // Handle adding a stop to a route
  const handleAddStop = (e) => {
    e.preventDefault();
    if (selectedRoute) {
      const updatedRoute = { ...selectedRoute };
      updatedRoute.stops = [...updatedRoute.stops, newStop];
      setSelectedRoute(updatedRoute);
      setNewStop({ stopId: '', stopName: '', latitude: 0, longitude: 0 });
      
      // In a real app, you would save this to the backend
    }
  };
  
  // Handle removing a stop from a route
  const handleRemoveStop = (stopId) => {
    if (selectedRoute) {
      const updatedRoute = { ...selectedRoute };
      updatedRoute.stops = updatedRoute.stops.filter(stop => stop.stopId !== stopId);
      setSelectedRoute(updatedRoute);
      
      // In a real app, you would save this to the backend
    }
  };
  
  // Handle assigning a route to a bus
  const handleAssignRoute = async (busId, routeId) => {
    try {
      const user = JSON.parse(localStorage.getItem('user'));
      const headers = {
        'X-Username': user.username
      };
      
      await axios.post(`http://localhost:8080/api/admin/buses/${busId}/assign-route/${routeId}`, {}, { headers });
      alert(`Route ${routeId} assigned to bus ${busId}`);
    } catch (err) {
      console.error('Error assigning route:', err);
      setError('Failed to assign route. Please try again.');
    }
  };
  
  // Handle input change for new bus form
  const handleBusInputChange = (e) => {
    const { name, value } = e.target;
    setNewBus({ ...newBus, [name]: value });
  };
  
  // Handle input change for new route form
  const handleRouteInputChange = (e) => {
    const { name, value } = e.target;
    setNewRoute({ ...newRoute, [name]: value });
  };
  
  // Handle input change for new stop form
  const handleStopInputChange = (e) => {
    const { name, value } = e.target;
    setNewStop({ ...newStop, [name]: value });
  };
  
  // Handle logout
  const handleLogout = () => {
    localStorage.removeItem('user');
    history.push('/admin/login');
  };
  
  if (loading) {
    return <div className="loading">Loading dashboard...</div>;
  }
  
  return (
    <div className="admin-dashboard">
      <header className="dashboard-header">
        <h1>Admin Dashboard</h1>
        <button className="logout-button" onClick={handleLogout}>Logout</button>
      </header>
      
      <div className="dashboard-stats">
        <div className="stat-card">
          <h3>Total Buses</h3>
          <p>{stats.totalBuses}</p>
        </div>
        <div className="stat-card">
          <h3>Total Routes</h3>
          <p>{stats.totalRoutes}</p>
        </div>
      </div>
      
      {error && <div className="error-message">{error}</div>}
      
      <div className="dashboard-tabs">
        <button 
          className={`tab-button ${activeTab === 'buses' ? 'active' : ''}`}
          onClick={() => setActiveTab('buses')}
        >
          Manage Buses
        </button>
        <button 
          className={`tab-button ${activeTab === 'routes' ? 'active' : ''}`}
          onClick={() => setActiveTab('routes')}
        >
          Manage Routes
        </button>
      </div>
      
      {activeTab === 'buses' && (
        <div className="tab-content">
          <div className="content-section">
            <h2>Add New Bus</h2>
            <form onSubmit={handleAddBus} className="admin-form">
              <div className="form-group">
                <label htmlFor="id">Bus ID</label>
                <input 
                  type="text" 
                  id="id" 
                  name="id" 
                  value={newBus.id} 
                  onChange={handleBusInputChange} 
                  required 
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="latitude">Latitude</label>
                <input 
                  type="number" 
                  id="latitude" 
                  name="latitude" 
                  value={newBus.latitude} 
                  onChange={handleBusInputChange} 
                  step="0.000001"
                  required 
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="longitude">Longitude</label>
                <input 
                  type="number" 
                  id="longitude" 
                  name="longitude" 
                  value={newBus.longitude} 
                  onChange={handleBusInputChange} 
                  step="0.000001"
                  required 
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="status">Status</label>
                <select 
                  id="status" 
                  name="status" 
                  value={newBus.status} 
                  onChange={handleBusInputChange}
                >
                  <option value="ACTIVE">Active</option>
                  <option value="INACTIVE">Inactive</option>
                  <option value="MAINTENANCE">Maintenance</option>
                </select>
              </div>
              
              <button type="submit" className="submit-button">Add Bus</button>
            </form>
          </div>
          
          <div className="content-section">
            <h2>Existing Buses</h2>
            <div className="table-container">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Status</th>
                    <th>Location</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {buses.map(bus => (
                    <tr key={bus.id}>
                      <td>{bus.id}</td>
                      <td>{bus.status}</td>
                      <td>{bus.latitude.toFixed(6)}, {bus.longitude.toFixed(6)}</td>
                      <td>
                        <button 
                          className="action-button view-button"
                          onClick={() => setSelectedBus(bus)}
                        >
                          View
                        </button>
                        <button 
                          className="action-button delete-button"
                          onClick={() => handleDeleteBus(bus.id)}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          
          {selectedBus && (
            <div className="modal-overlay">
              <div className="modal-content">
                <h2>Bus Details: {selectedBus.id}</h2>
                <div className="bus-details">
                  <p><strong>Status:</strong> {selectedBus.status}</p>
                  <p><strong>Location:</strong> {selectedBus.latitude.toFixed(6)}, {selectedBus.longitude.toFixed(6)}</p>
                  
                  <div className="assign-route-section">
                    <h3>Assign Route</h3>
                    <select 
                      id="routeSelect" 
                      onChange={(e) => {
                        if (e.target.value) {
                          handleAssignRoute(selectedBus.id, e.target.value);
                        }
                      }}
                      defaultValue=""
                    >
                      <option value="" disabled>Select a route</option>
                      {routes.map(route => (
                        <option key={route.routeId} value={route.routeId}>
                          {route.routeName}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
                <button 
                  className="close-button"
                  onClick={() => setSelectedBus(null)}
                >
                  Close
                </button>
              </div>
            </div>
          )}
        </div>
      )}
      
      {activeTab === 'routes' && (
        <div className="tab-content">
          <div className="content-section">
            <h2>Add New Route</h2>
            <form onSubmit={handleAddRoute} className="admin-form">
              <div className="form-group">
                <label htmlFor="routeId">Route ID</label>
                <input 
                  type="text" 
                  id="routeId" 
                  name="routeId" 
                  value={newRoute.routeId} 
                  onChange={handleRouteInputChange} 
                  required 
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="routeName">Route Name</label>
                <input 
                  type="text" 
                  id="routeName" 
                  name="routeName" 
                  value={newRoute.routeName} 
                  onChange={handleRouteInputChange} 
                  required 
                />
              </div>
              
              <button type="submit" className="submit-button">Add Route</button>
            </form>
          </div>
          
          <div className="content-section">
            <h2>Existing Routes</h2>
            <div className="table-container">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Name</th>
                    <th>Stops</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {routes.map(route => (
                    <tr key={route.routeId}>
                      <td>{route.routeId}</td>
                      <td>{route.routeName}</td>
                      <td>{route.stops ? route.stops.length : 0} stops</td>
                      <td>
                        <button 
                          className="action-button view-button"
                          onClick={() => setSelectedRoute(route)}
                        >
                          Manage Stops
                        </button>
                        <button 
                          className="action-button delete-button"
                          onClick={() => handleDeleteRoute(route.routeId)}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          
          {selectedRoute && (
            <div className="modal-overlay">
              <div className="modal-content route-modal">
                <h2>Route: {selectedRoute.routeName}</h2>
                
                <div className="stops-section">
                  <h3>Add Stop</h3>
                  <form onSubmit={handleAddStop} className="admin-form">
                    <div className="form-group">
                      <label htmlFor="stopId">Stop ID</label>
                      <input 
                        type="text" 
                        id="stopId" 
                        name="stopId" 
                        value={newStop.stopId} 
                        onChange={handleStopInputChange} 
                        required 
                      />
                    </div>
                    
                    <div className="form-group">
                      <label htmlFor="stopName">Stop Name</label>
                      <input 
                        type="text" 
                        id="stopName" 
                        name="stopName" 
                        value={newStop.stopName} 
                        onChange={handleStopInputChange} 
                        required 
                      />
                    </div>
                    
                    <div className="form-group">
                      <label htmlFor="stopLatitude">Latitude</label>
                      <input 
                        type="number" 
                        id="stopLatitude" 
                        name="latitude" 
                        value={newStop.latitude} 
                        onChange={handleStopInputChange} 
                        step="0.000001"
                        required 
                      />
                    </div>
                    
                    <div className="form-group">
                      <label htmlFor="stopLongitude">Longitude</label>
                      <input 
                        type="number" 
                        id="stopLongitude" 
                        name="longitude" 
                        value={newStop.longitude} 
                        onChange={handleStopInputChange} 
                        step="0.000001"
                        required 
                      />
                    </div>
                    
                    <button type="submit" className="submit-button">Add Stop</button>
                  </form>
                  
                  <h3>Stops</h3>
                  {selectedRoute.stops && selectedRoute.stops.length > 0 ? (
                    <div className="table-container">
                      <table className="data-table">
                        <thead>
                          <tr>
                            <th>ID</th>
                            <th>Name</th>
                            <th>Location</th>
                            <th>Actions</th>
                          </tr>
                        </thead>
                        <tbody>
                          {selectedRoute.stops.map(stop => (
                            <tr key={stop.stopId}>
                              <td>{stop.stopId}</td>
                              <td>{stop.stopName}</td>
                              <td>{stop.latitude.toFixed(6)}, {stop.longitude.toFixed(6)}</td>
                              <td>
                                <button 
                                  className="action-button delete-button"
                                  onClick={() => handleRemoveStop(stop.stopId)}
                                >
                                  Remove
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  ) : (
                    <p>No stops added to this route yet.</p>
                  )}
                </div>
                
                <button 
                  className="close-button"
                  onClick={() => setSelectedRoute(null)}
                >
                  Close
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
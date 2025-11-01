import React from 'react';
import { BrowserRouter as Router, Route, Switch } from 'react-router-dom';
import BusMap from './components/BusMap';
import BusList from './components/BusList';
import RouteDetails from './components/RouteDetails';
import SeatAvailability from './components/SeatAvailability';
import SafetyInfo from './components/SafetyInfo';
import WeatherAlert from './components/WeatherAlert';
import Header from './components/Header';
import Footer from './components/Footer';
import AdminLogin from './components/AdminLogin';
import AdminDashboard from './components/AdminDashboard';
import SessionTimeout from './components/SessionTimeout';
import './App.css';

function App() {
    return (
        <Router>
            <div className="app">
                <SessionTimeout />
                <Header />
                <WeatherAlert />
                <main className="main-content">
                    <Switch>
                        <Route path="/" exact component={BusList} />
                        <Route path="/map" component={BusMap} />
                        <Route path="/route/:id" component={RouteDetails} />
                        <Route path="/seats" component={SeatAvailability} />
                        <Route path="/safety" component={SafetyInfo} />
                        <Route path="/admin/login" component={AdminLogin} />
                        <Route path="/admin/dashboard" component={AdminDashboard} />
                    </Switch>
                </main>
                <Footer />
            </div>
        </Router>
    );
}

export default App;
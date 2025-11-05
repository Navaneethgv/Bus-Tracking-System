# 🏗️ System Architecture - Mobile GPS Tracking

## 📊 Component Overview

```
┌─────────────────────────────────────────────────────────────────┐
│                    LOCAL WI-FI NETWORK                          │
│                      (192.168.1.x)                              │
│                                                                 │
│  ┌──────────────┐         ┌──────────────┐      ┌──────────┐  │
│  │   MOBILE     │         │   DESKTOP    │      │ DESKTOP  │  │
│  │   DEVICE     │◄───────►│   BACKEND    │◄────►│  BROWSER │  │
│  │  (GPS Data)  │  POST   │ Spring Boot  │ GET  │  (Map)   │  │
│  └──────────────┘         └──────────────┘      └──────────┘  │
│       📱                         🖥️                   🗺️       │
└─────────────────────────────────────────────────────────────────┘
```

---

## 🔄 Data Flow

### 1. Mobile → Backend (Location Updates)
```
Mobile Browser (track.html)
    ↓ [Geolocation API]
Gets GPS coordinates (lat, lon)
    ↓ [Every 3 seconds]
POST http://192.168.1.100:8081/api/update-location
    ↓ [JSON]
{
  "latitude": 11.1271,
  "longitude": 78.6569
}
    ↓
LocationController.updateLocation()
    ↓
LocationService.updateLocation()
    ↓
Store in AtomicReference<BusLocation>
    ↓
Response: {"success": true, ...}
```

### 2. Backend → Desktop (Location Fetch)
```
Desktop Browser (gov-bus-tracking-redesigned.html)
    ↓ [Every 3 seconds]
GET http://localhost:8081/api/current-location
    ↓
LocationController.getCurrentLocation()
    ↓
LocationService.getCurrentLocation()
    ↓
Retrieve from AtomicReference
    ↓ [JSON Response]
{
  "id": "mobile-gps",
  "latitude": 11.1271,
  "longitude": 78.6569,
  "status": "tracking",
  "timestamp": 1699200000000
}
    ↓
BusTrackingApp.updateLiveGpsMarker()
    ↓
Leaflet.js animates marker on map
```

---

## 🧩 Component Details

### 📱 Mobile App (`track.html`)

**Technology Stack:**
- HTML5 + CSS3 + Vanilla JavaScript
- Geolocation API
- Fetch API for HTTP requests
- LocalStorage for configuration

**Key Features:**
- GPS tracking with high accuracy mode
- Configurable server IP/port
- Real-time status indicators
- Battery-efficient wake lock
- Touch-optimized UI
- Connection error handling

**Functions:**
```javascript
startTracking()           // Initialize GPS tracking
stopTracking()            // Stop GPS tracking
sendLocationUpdate()      // POST coordinates to backend
updateDisplay()           // Update UI with current location
updateConfig()            // Save configuration to localStorage
```

---

### 🖥️ Backend Server (Spring Boot)

**Technology Stack:**
- Java 17
- Spring Boot 2.7.18
- Spring Web MVC
- In-memory storage (AtomicReference)

**Key Components:**

#### `LocationController`
```java
@RestController
@RequestMapping("/api")

POST   /api/update-location      // Receive GPS from mobile
GET    /api/current-location     // Send GPS to desktop
GET    /api/tracking-status      // Check tracking status
```

#### `LocationService`
```java
@Service
- updateLocation(lat, lon)       // Store GPS coordinates
- getCurrentLocation()           // Retrieve latest GPS
- clearLocation()                // Clear stored data
```

#### `BusLocation` (Model)
```java
- id: String                     // Unique identifier
- latitude: double               // GPS latitude
- longitude: double              // GPS longitude
- status: String                 // tracking/stale
- timestamp: Long                // Update timestamp
```

#### `WebConfig` (CORS)
```java
- allowedOriginPatterns("*")     // Allow all origins
- allowedMethods(...)            // GET, POST, etc.
```

---

### 🗺️ Desktop Map (`gov-bus-tracking-redesigned.html`)

**Technology Stack:**
- HTML5 + CSS3 + JavaScript
- Leaflet.js 1.9.4
- OpenStreetMap tiles
- FontAwesome 6.4.0

**Key Features:**
- Tamil Nadu region focus (11.1271, 78.6569)
- Live GPS marker with pulsating animation
- Smooth marker movement (easing animation)
- Auto-refresh every 3 seconds
- Zoom controls (levels 5-18)
- Responsive popup with real-time data

**Functions:**
```javascript
initializeMap()              // Initialize Leaflet map
startLiveGpsTracking()       // Start polling API
updateLiveGpsMarker()        // Update/create GPS marker
animateMarker()              // Smooth marker movement
```

---

## 🌐 Network Configuration

### Port Configuration
```
Backend Server: 0.0.0.0:8081
  ↓
Accessible via:
  - localhost:8081           (Desktop same machine)
  - 192.168.1.100:8081      (Mobile on same Wi-Fi)
```

### CORS Policy
```
Allow-Origin: *
Allow-Methods: GET, POST, PUT, DELETE, OPTIONS
Allow-Headers: *
Allow-Credentials: false
```

---

## 🎨 User Interface States

### Mobile App States

#### 1. Initial State
```
Status: "Ready to Track" (Red)
Updates Sent: 0
Latitude: --
Longitude: --
Button: "Start Tracking" (Visible)
```

#### 2. Tracking State
```
Status: "Tracking Active" (Green, Pulsating)
Updates Sent: Incrementing (1, 2, 3...)
Latitude: 11.123456
Longitude: 78.654321
Accuracy: 15m
Button: "Stop Tracking" (Visible)
```

#### 3. Error State
```
Alert: "Network error" or "Permission denied"
Status: "Tracking Stopped" (Red)
```

---

### Desktop Map States

#### 1. Waiting for Data
```
Map: Tamil Nadu center (zoom 7)
Marker: None
Status: Polling API every 3 seconds
Console: "Live GPS tracking: waiting for data..."
```

#### 2. Live Tracking
```
Map: Auto-centered on GPS location (zoom 13)
Marker: Blue pulsating circle with phone icon
Popup: Shows coordinates, status "🟢 Live"
Status: Updating every 3 seconds
```

#### 3. Stale Data
```
Marker: Present but status changes to "🟡 Stale"
Condition: No updates for >30 seconds
```

---

## 🔐 Security Architecture

### Current Implementation (Development)
```
Mobile ──────► Backend ──────► Desktop
  ↓              ↓               ↓
No Auth       No Auth        No Auth
HTTPS: No     HTTPS: No      HTTPS: No
Validation:   Validation:    Validation:
  Lat/Lon       Basic          None
  Range
```

### Production Recommendations
```
Mobile ──────► Backend ──────► Desktop
  ↓              ↓               ↓
JWT Token     JWT Verify     JWT Token
HTTPS: Yes    HTTPS: Yes     HTTPS: Yes
Validation:   Validation:    Validation:
  Lat/Lon       Strict         Token
  Range         + Rate         Expiry
  + Device      Limiting
  ID
```

---

## 📊 Performance Metrics

### Update Frequencies
- Mobile → Backend: Every 3 seconds (configurable)
- Desktop ← Backend: Every 3 seconds (fixed)
- Bus markers refresh: Every 10 seconds

### Network Traffic
```
Per Update:
  Request: ~200 bytes (POST JSON)
  Response: ~150 bytes (JSON)
  
Per Minute (3-second interval):
  Mobile sends: 20 requests × 200 bytes = 4KB
  Desktop receives: 20 requests × 150 bytes = 3KB
  
Per Hour:
  Mobile: ~240KB
  Desktop: ~180KB
```

### Memory Usage
```
Backend (in-memory):
  Single BusLocation object: ~200 bytes
  No database overhead
  
Mobile Browser:
  JavaScript heap: ~5-10 MB
  
Desktop Browser:
  Leaflet map: ~20-30 MB
  Markers: ~1KB each
```

---

## 🛠️ Technology Stack Summary

| Layer | Technology | Purpose |
|-------|-----------|---------|
| **Mobile Frontend** | HTML5, CSS3, JavaScript | GPS tracking UI |
| **Mobile API** | Geolocation API | Get device location |
| **Mobile Storage** | LocalStorage | Save configuration |
| **Backend** | Spring Boot 2.7 | REST API server |
| **Backend Language** | Java 17 | Application logic |
| **Backend Storage** | AtomicReference | In-memory data |
| **Desktop Frontend** | HTML5, CSS3, JavaScript | Map display |
| **Desktop Map** | Leaflet.js 1.9.4 | Interactive map |
| **Map Tiles** | OpenStreetMap | Map imagery |
| **Icons** | FontAwesome 6.4.0 | UI icons |
| **Network** | HTTP REST | Communication |
| **Data Format** | JSON | Data exchange |

---

## 🚀 Deployment Options

### Current Setup (Local)
```
└── Local Wi-Fi Network
    ├── Desktop (192.168.1.100)
    │   └── Spring Boot Backend (port 8081)
    └── Mobile (192.168.1.101)
        └── Browser opens track.html
```

### Future Production Setup
```
└── Internet
    ├── Cloud Server (AWS/Azure/GCP)
    │   ├── Spring Boot (HTTPS, port 443)
    │   ├── PostgreSQL Database
    │   └── Redis Cache
    ├── CDN
    │   └── Static Files (track.html, maps)
    └── Mobile App
        └── Native iOS/Android App
```

---

## 📈 Scalability Considerations

### Current Limitations
- Single GPS device only
- In-memory storage (data lost on restart)
- No authentication/authorization
- No data persistence
- No load balancing

### Future Enhancements
- Multiple bus tracking
- Database storage (PostgreSQL)
- WebSocket for real-time updates
- Redis cache for performance
- User authentication (JWT)
- Driver/passenger apps
- Route planning algorithms
- Historical data analysis
- Push notifications

---

**© 2025 Tamil Nadu Bus Tracking System**

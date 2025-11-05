# 📱 Mobile GPS Tracking Setup Guide
## Tamil Nadu Bus Tracking System

This guide will help you set up real-time GPS tracking using your mobile phone and desktop computer on the same Wi-Fi network.

---

## 🎯 Overview

- **Mobile Device**: Acts as GPS tracker, sends location data to backend
- **Desktop Computer**: Runs Spring Boot backend and displays live map
- **Backend Server**: Receives GPS data via REST API and serves it to desktop

---

## 🚀 Quick Start

### Step 1: Find Your Computer's IP Address

#### On Windows:
1. Open Command Prompt (Win + R, type `cmd`, press Enter)
2. Type: `ipconfig`
3. Look for "IPv4 Address" under your Wi-Fi adapter
4. Example: `192.168.1.100`

#### On macOS/Linux:
1. Open Terminal
2. Type: `ifconfig` (macOS) or `ip addr` (Linux)
3. Look for your Wi-Fi interface (usually `en0` or `wlan0`)
4. Find the `inet` address
5. Example: `192.168.1.100`

---

### Step 2: Start the Spring Boot Backend

1. Open terminal/command prompt in the project directory
2. Navigate to backend folder:
   ```bash
   cd backend
   ```

3. Run the Spring Boot application:
   ```bash
   mvn spring-boot:run
   ```
   OR if using the compiled JAR:
   ```bash
   java -jar target/gov-bus-tracking-1.0-SNAPSHOT.jar
   ```

4. Verify the server started successfully:
   - Check for message: `Started BusTrackingApplication on port 8081`
   - Test endpoint: Open browser and go to `http://localhost:8081/api/tracking-status`

---

### Step 3: Configure Mobile Tracking App

1. **On your mobile device**, connect to the **same Wi-Fi network** as your computer

2. Open mobile browser (Chrome, Safari, etc.)

3. Navigate to: `http://YOUR_COMPUTER_IP:8081/track.html`
   - Replace `YOUR_COMPUTER_IP` with the IP address you found in Step 1
   - Example: `http://192.168.1.100:8081/track.html`

4. In the Configuration section:
   - **Server IP Address**: Enter your computer's IP (e.g., `192.168.1.100`)
   - **Server Port**: `8081` (default)
   - **Update Interval**: `3` seconds (recommended)

5. Click **"Save Configuration"**

6. Click **"Start Tracking"**

7. Grant location permissions when prompted

---

### Step 4: Open Desktop Map

1. **On your desktop computer**, open a web browser

2. Navigate to one of these files:
   - `file:///C:/Users/gvnav/Downloads/gov-bus-tracking/gov-bus-tracking/gov-bus-tracking-redesigned.html`
   - OR `http://localhost:8081/gov-bus-tracking-redesigned.html` (if served by backend)

3. Click on **"Bus Tracking"** or **"Live Map"** section

4. The map will:
   - Initialize with Tamil Nadu region view (lat: 11.1271, lon: 78.6569, zoom: 7)
   - Start polling for live GPS data every 3 seconds
   - Display a blue pulsating marker when GPS data is received
   - Show "Current Bus Location (Live GPS)" with real-time updates

---

## 🔧 Configuration Files

### Backend Configuration

**File**: `backend/src/main/resources/application.properties`

```properties
# Server configuration
server.port=8081
# Bind to all network interfaces for mobile access
server.address=0.0.0.0

# Logging configuration
logging.level.com.bustracking=INFO
logging.level.org.springframework.web=DEBUG
```

### Desktop Map Configuration

The desktop map will automatically use `localhost:8081` by default. If you need to change it:

1. Open browser console (F12)
2. Run these commands:
   ```javascript
   localStorage.setItem('desktopServerIp', '192.168.1.100');
   localStorage.setItem('desktopServerPort', '8081');
   ```
3. Reload the page

---

## 🌐 Network Configuration

### Firewall Settings (Windows)

If the mobile device cannot connect:

1. Open **Windows Defender Firewall**
2. Click **"Allow an app or feature through Windows Defender Firewall"**
3. Click **"Change settings"** → **"Allow another app"**
4. Add Java (for Spring Boot) and allow it on **Private networks**

### Port Forwarding

The backend listens on port `8081`. Ensure:
- Port 8081 is not blocked by firewall
- No other application is using port 8081
- Router doesn't block local network traffic

---

## 📍 API Endpoints

### Mobile → Backend

**POST** `/api/update-location`
```json
{
  "latitude": 11.1271,
  "longitude": 78.6569
}
```

**Response:**
```json
{
  "success": true,
  "message": "Location updated successfully",
  "latitude": 11.1271,
  "longitude": 78.6569,
  "timestamp": 1699200000000
}
```

### Desktop → Backend

**GET** `/api/current-location`

**Response:**
```json
{
  "id": "mobile-gps",
  "latitude": 11.1271,
  "longitude": 78.6569,
  "status": "tracking",
  "timestamp": 1699200000000
}
```

**GET** `/api/tracking-status`

**Response:**
```json
{
  "isActive": true,
  "lastUpdate": 1699200000000,
  "hasData": true
}
```

---

## 🎨 Map Features

### Tamil Nadu Region Focus
- **Center**: Latitude 11.1271, Longitude 78.6569
- **Default Zoom**: 7 (state-level view)
- **Zoom Range**: 5-18 (regional to street level)

### Live GPS Marker
- **Icon**: Blue pulsating circle with mobile phone icon
- **Animation**: Smooth movement between updates
- **Popup**: Shows coordinates, status, and update time
- **Auto-center**: Map automatically centers on first location

### Controls
- **Zoom**: +/- buttons, scroll wheel, double-click
- **Pan**: Click and drag
- **Touch**: Pinch-to-zoom on mobile devices

---

## 🐛 Troubleshooting

### Mobile Cannot Connect

**Problem**: Mobile shows "Network error" or "Failed to send location"

**Solutions**:
1. Verify both devices are on the same Wi-Fi network
2. Check firewall settings on desktop
3. Ensure backend is running (`http://YOUR_IP:8081/api/tracking-status`)
4. Try using computer's IP instead of `localhost`
5. Disable VPN on both devices

### Backend Not Starting

**Problem**: `Port 8081 already in use`

**Solution**:
```bash
# Find process using port 8081
netstat -ano | findstr :8081  (Windows)
lsof -i :8081  (macOS/Linux)

# Kill the process or change port in application.properties
server.port=8082
```

### No GPS Data on Desktop

**Problem**: Map shows "No GPS data available"

**Solutions**:
1. Verify mobile tracking is started (green "Tracking Active" status)
2. Check mobile sent at least one update (Update Count > 0)
3. Verify desktop is polling correct IP and port
4. Check browser console for errors (F12)
5. Ensure backend logs show "Location updated" messages

### GPS Accuracy Issues

**Problem**: Location is inaccurate or jumpy

**Solutions**:
1. Enable **High Accuracy** mode on mobile (already enabled in track.html)
2. Move to an open area with clear sky view
3. Ensure location services are enabled on mobile device
4. Wait 10-20 seconds for GPS to stabilize
5. Increase update interval to reduce jitter

### Cross-Origin (CORS) Errors

**Problem**: Browser shows CORS policy error

**Solution**: Already configured in `WebConfig.java`:
```java
.allowedOriginPatterns("*")
.allowedMethods("GET", "POST", "PUT", "DELETE", "OPTIONS")
```

If still experiencing issues, restart the backend server.

---

## 📊 Testing Checklist

- [ ] Backend starts successfully on port 8081
- [ ] Can access `http://localhost:8081/api/tracking-status` from desktop
- [ ] Can access `http://YOUR_IP:8081/track.html` from mobile
- [ ] Mobile tracking app loads and shows configuration
- [ ] Mobile grants location permission
- [ ] Mobile tracking starts (green status indicator)
- [ ] Mobile shows increasing "Updates Sent" count
- [ ] Desktop map loads with Tamil Nadu view
- [ ] Desktop map shows blue GPS marker
- [ ] Marker moves smoothly as you move with mobile
- [ ] Popup shows current coordinates and "🟢 Live" status

---

## 🚦 Expected Behavior

### When Everything Works:

1. **Mobile Device**:
   - Shows "Tracking Active" with green background
   - Updates Sent counter increases every 3 seconds
   - Displays current coordinates
   - Accuracy shown in meters

2. **Desktop Map**:
   - Shows Tamil Nadu region
   - Blue pulsating marker appears at your mobile's location
   - Marker smoothly moves as you move
   - Popup shows real-time coordinates and update time
   - Console logs: "Location updated: X, Y"

3. **Backend Console**:
   - Shows: `📍 Location updated: 11.1271, 78.6569`
   - Updates appear every 3 seconds

---

## 🔒 Security Notes

- This setup is designed for **local network use only**
- CORS is configured to allow all origins for development
- No authentication is implemented
- GPS data is stored in-memory only (not persisted)
- Do not expose port 8081 to the internet

---

## 🚀 Production Deployment

For production use:

1. Enable HTTPS
2. Add authentication (JWT tokens)
3. Use database for location persistence
4. Implement rate limiting
5. Add user/bus identification
6. Configure specific CORS origins
7. Use environment variables for configuration
8. Deploy backend to cloud server
9. Use production-grade map tiles

---

## 📞 Support

If you encounter issues:

1. Check backend logs for errors
2. Check browser console (F12) for JavaScript errors
3. Verify network connectivity
4. Ensure GPS permissions are granted
5. Test with `curl` command:
   ```bash
   curl -X POST http://YOUR_IP:8081/api/update-location \
     -H "Content-Type: application/json" \
     -d '{"latitude":11.1271,"longitude":78.6569}'
   ```

---

## 🎉 Success!

If you can see your mobile's location updating on the desktop map, congratulations! You now have a working real-time GPS tracking system for your Tamil Nadu Bus Tracking application.

**Next Steps**:
- Add multiple bus tracking
- Implement route planning
- Add notifications for arrival times
- Create driver mobile app
- Add passenger mobile app

---

**© 2025 Tamil Nadu Bus Tracking System**

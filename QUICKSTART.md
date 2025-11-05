# 📱 Quick Start - Mobile GPS Tracking

## 🚀 In 3 Simple Steps:

### 1️⃣ Start Backend (on your computer)
```bash
cd backend
mvn spring-boot:run
```
OR double-click `start-backend.bat`

### 2️⃣ Configure Mobile App
1. Find your computer's IP address:
   - Windows: Run `ipconfig` in Command Prompt
   - Look for "IPv4 Address" (e.g., `192.168.1.100`)

2. On your phone, open browser and go to:
   ```
   http://YOUR_COMPUTER_IP:8081/track.html
   ```
   Example: `http://192.168.1.100:8081/track.html`

3. Configure settings:
   - **Server IP**: Your computer's IP (e.g., `192.168.1.100`)
   - **Server Port**: `8081`
   - **Update Interval**: `3` seconds

4. Click "Save Configuration" → "Start Tracking"
5. Grant location permission

### 3️⃣ Open Desktop Map
Open in browser:
```
gov-bus-tracking/gov-bus-tracking-redesigned.html
```

Navigate to "Bus Tracking" section to see live GPS location!

---

## ✅ Verify Everything Works

- [ ] Mobile shows "Tracking Active" (green)
- [ ] Mobile "Updates Sent" counter increases
- [ ] Desktop map shows blue pulsating marker
- [ ] Marker moves as you move with phone
- [ ] Popup shows real-time coordinates

---

## 🗺️ Map Details

- **Region**: Tamil Nadu, India
- **Center**: 11.1271°N, 78.6569°E
- **Default Zoom**: 7 (state view)
- **Update Frequency**: Every 3 seconds
- **Marker Style**: Blue pulsating circle with phone icon

---

## 🔧 API Endpoints

| Endpoint | Method | Purpose |
|----------|--------|---------|
| `/api/update-location` | POST | Mobile sends GPS data |
| `/api/current-location` | GET | Desktop fetches GPS data |
| `/api/tracking-status` | GET | Check tracking status |

---

## 🐛 Common Issues

### Mobile Can't Connect
✅ **Solution**: Ensure both devices on same Wi-Fi network

### No GPS Marker on Desktop
✅ **Solution**: Check mobile is tracking (green status)

### Port 8081 In Use
✅ **Solution**: Change port in `application.properties`

---

## 📁 Key Files

```
gov-bus-tracking/
├── backend/
│   ├── src/main/java/com/bustracking/
│   │   ├── controller/LocationController.java  ← GPS API endpoints
│   │   ├── service/LocationService.java        ← Location storage
│   │   └── config/WebConfig.java               ← CORS config
│   └── src/main/resources/
│       └── application.properties              ← Server config
├── track.html                                  ← Mobile GPS tracker
├── gov-bus-tracking-redesigned.html            ← Desktop map
├── MOBILE_GPS_SETUP.md                         ← Full setup guide
└── start-backend.bat                           ← Quick start script
```

---

## 📱 Mobile App Features

- ✅ Real-time GPS tracking
- ✅ Location permission handling
- ✅ Configurable update interval
- ✅ Connection status indicators
- ✅ Update counter and accuracy display
- ✅ Battery-efficient wake lock
- ✅ Responsive mobile UI
- ✅ Touch-friendly buttons

---

## 🗺️ Desktop Map Features

- ✅ Tamil Nadu region focus
- ✅ Live GPS marker with animation
- ✅ Smooth marker movement
- ✅ Real-time coordinate display
- ✅ Status indicators (Live/Stale)
- ✅ Auto-refresh every 3 seconds
- ✅ Zoom controls (5-18 levels)
- ✅ OpenStreetMap integration

---

## 🔒 Security Notes

⚠️ **Local Network Only** - Not for internet exposure
⚠️ **No Authentication** - Development/testing only
⚠️ **In-Memory Storage** - Data not persisted

---

## 📞 Need Help?

See full setup guide: `MOBILE_GPS_SETUP.md`

Test backend:
```bash
curl http://localhost:8081/api/tracking-status
```

Test GPS update:
```bash
curl -X POST http://localhost:8081/api/update-location \
  -H "Content-Type: application/json" \
  -d '{"latitude":11.1271,"longitude":78.6569}'
```

---

**Happy Tracking! 🚌📍**

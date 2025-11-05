package com.bustracking.controller;

import com.bustracking.model.BusLocation;
import com.bustracking.service.LocationService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "*") // Allow access from mobile on local Wi-Fi
public class LocationController {

    @Autowired
    private LocationService locationService;

    /**
     * POST endpoint to receive GPS coordinates from mobile device
     * Expected JSON: {"latitude": 11.1271, "longitude": 78.6569}
     */
    @PostMapping("/update-location")
    public ResponseEntity<Map<String, Object>> updateLocation(@RequestBody Map<String, Double> location) {
        Map<String, Object> response = new HashMap<>();
        try {
            Double latitude = location.get("latitude");
            Double longitude = location.get("longitude");

            if (latitude == null || longitude == null) {
                response.put("success", false);
                response.put("message", "Latitude and longitude are required");
                return ResponseEntity.badRequest().body(response);
            }

            // Basic coordinate validation for Tamil Nadu region
            if (latitude < 8.0 || latitude > 14.0 || longitude < 76.0 || longitude > 81.0) {
                response.put("success", true);
                response.put("message", "Coordinates outside Tamil Nadu region, but accepted");
            } else {
                response.put("success", true);
                response.put("message", "Location updated successfully");
            }

            // Update the location in the service
            locationService.updateLocation(latitude, longitude);

            response.put("latitude", latitude);
            response.put("longitude", longitude);
            response.put("timestamp", System.currentTimeMillis());
            return ResponseEntity.ok(response);

        } catch (Exception e) {
            response.put("success", false);
            response.put("message", "Error updating location: " + e.getMessage());
            return ResponseEntity.internalServerError().body(response);
        }
    }

    /**
     * GET endpoint to fetch the current GPS location for desktop map
     */
    @GetMapping("/current-location")
    public ResponseEntity<BusLocation> getCurrentLocation() {
        BusLocation location = locationService.getCurrentLocation();

        if (location == null) {
            BusLocation defaultLocation = new BusLocation();
            defaultLocation.setId("default");
            defaultLocation.setLatitude(11.1271);
            defaultLocation.setLongitude(78.6569);
            defaultLocation.setStatus("No GPS data available");
            return ResponseEntity.ok(defaultLocation);
        }

        return ResponseEntity.ok(location);
    }

    /**
     * GET endpoint to check if live tracking is active
     */
    @GetMapping("/tracking-status")
    public ResponseEntity<Map<String, Object>> getTrackingStatus() {
        BusLocation location = locationService.getCurrentLocation();

        Map<String, Object> status = new HashMap<>();
        status.put("isActive", location != null && "tracking".equals(location.getStatus()));
        status.put("lastUpdate", location != null ? location.getTimestamp() : null);
        status.put("hasData", location != null);

        return ResponseEntity.ok(status);
    }
}

package com.bustracking.service;

import com.bustracking.model.BusLocation;
import org.springframework.stereotype.Service;

import java.util.concurrent.atomic.AtomicReference;

@Service
public class LocationService {

    // In-memory storage for the current GPS location
    private final AtomicReference<BusLocation> currentLocation = new AtomicReference<>();

    /**
     * Update the current location with new GPS coordinates
     */
    public void updateLocation(double latitude, double longitude) {
        BusLocation location = new BusLocation();
        location.setId("mobile-gps");
        location.setLatitude(latitude);
        location.setLongitude(longitude);
        location.setStatus("tracking");
        location.setTimestamp(System.currentTimeMillis());
        
        currentLocation.set(location);
        
        System.out.println("📍 Location updated: " + latitude + ", " + longitude);
    }

    /**
     * Get the current GPS location
     * Returns null if no location has been set
     */
    public BusLocation getCurrentLocation() {
        BusLocation location = currentLocation.get();
        
        // Check if location is stale (older than 30 seconds)
        if (location != null && location.getTimestamp() != null) {
            long age = System.currentTimeMillis() - location.getTimestamp();
            if (age > 30000) { // 30 seconds
                location.setStatus("stale");
            }
        }
        
        return location;
    }

    /**
     * Clear the current location
     */
    public void clearLocation() {
        currentLocation.set(null);
        System.out.println("🔴 Location cleared");
    }
}

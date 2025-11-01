package com.bustracking.controller;

import com.bustracking.model.BusLocation;
import com.bustracking.model.BusRoute;
import com.bustracking.service.BusService;
import com.bustracking.service.RouteService;
import com.bustracking.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/admin")
public class AdminController {

    @Autowired
    private BusService busService;

    @Autowired
    private RouteService routeService;

    @Autowired
    private UserService userService;

    @GetMapping("/dashboard")
    public ResponseEntity<?> getDashboard(@RequestHeader("X-Username") String username) {
        if (!userService.isAdmin(username)) {
            return ResponseEntity.status(403).body("Access denied");
        }

        Map<String, Object> dashboard = new HashMap<>();
        dashboard.put("totalBuses", busService.getAllBuses().size());
        dashboard.put("totalRoutes", routeService.getAllRoutes().size());
        
        return ResponseEntity.ok(dashboard);
    }

    @GetMapping("/buses")
    public ResponseEntity<?> getAllBuses(@RequestHeader("X-Username") String username) {
        if (!userService.isAdmin(username)) {
            return ResponseEntity.status(403).body("Access denied");
        }

        List<BusLocation> buses = busService.getAllBuses();
        return ResponseEntity.ok(buses);
    }

    @GetMapping("/routes")
    public ResponseEntity<?> getAllRoutes(@RequestHeader("X-Username") String username) {
        if (!userService.isAdmin(username)) {
            return ResponseEntity.status(403).body("Access denied");
        }

        List<BusRoute> routes = routeService.getAllRoutes();
        return ResponseEntity.ok(routes);
    }

    @PostMapping("/buses/{busId}/assign-route/{routeId}")
    public ResponseEntity<?> assignRouteTobus(
            @PathVariable String busId,
            @PathVariable String routeId,
            @RequestHeader("X-Username") String username) {
        
        if (!userService.isAdmin(username)) {
            return ResponseEntity.status(403).body("Access denied");
        }

        BusLocation bus = busService.getBusById(busId);
        BusRoute route = routeService.getRouteById(routeId);

        if (bus == null) {
            return ResponseEntity.status(404).body("Bus not found");
        }

        if (route == null) {
            return ResponseEntity.status(404).body("Route not found");
        }

        // In a real implementation, you would update the bus with the route ID
        // For now, we'll just return a success message
        Map<String, String> response = new HashMap<>();
        response.put("message", "Route " + routeId + " assigned to bus " + busId);
        
        return ResponseEntity.ok(response);
    }
}
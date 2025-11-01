package com.bustracking.controller;

import com.bustracking.model.BusRoute;
import com.bustracking.model.RouteStop;
import com.bustracking.service.RouteService;
import com.bustracking.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/routes")
public class RouteController {

    @Autowired
    private RouteService routeService;

    @Autowired
    private UserService userService;

    @GetMapping
    public ResponseEntity<List<BusRoute>> getAllRoutes() {
        List<BusRoute> routes = routeService.getAllRoutes();
        return ResponseEntity.ok(routes);
    }

    @GetMapping("/{id}")
    public ResponseEntity<BusRoute> getRouteById(@PathVariable String id) {
        BusRoute route = routeService.getRouteById(id);
        return route != null ? ResponseEntity.ok(route) : ResponseEntity.notFound().build();
    }

    @PostMapping
    public ResponseEntity<?> createRoute(
            @RequestBody BusRoute route,
            @RequestHeader("X-Username") String username) {
        
        if (!userService.isAdmin(username)) {
            return ResponseEntity.status(403).body("Only administrators can create routes");
        }
        
        BusRoute createdRoute = routeService.createRoute(route);
        return ResponseEntity.status(201).body(createdRoute);
    }

    @PutMapping("/{id}")
    public ResponseEntity<?> updateRoute(
            @PathVariable String id,
            @RequestBody BusRoute route,
            @RequestHeader("X-Username") String username) {
        
        if (!userService.isAdmin(username)) {
            return ResponseEntity.status(403).body("Only administrators can update routes");
        }
        
        BusRoute updatedRoute = routeService.updateRoute(id, route);
        return updatedRoute != null ? ResponseEntity.ok(updatedRoute) : ResponseEntity.notFound().build();
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteRoute(
            @PathVariable String id,
            @RequestHeader("X-Username") String username) {
        
        if (!userService.isAdmin(username)) {
            return ResponseEntity.status(403).body("Only administrators can delete routes");
        }
        
        boolean isDeleted = routeService.deleteRoute(id);
        return isDeleted ? ResponseEntity.noContent().build() : ResponseEntity.notFound().build();
    }

    @PostMapping("/{routeId}/stops")
    public ResponseEntity<?> addStopToRoute(
            @PathVariable String routeId,
            @RequestBody RouteStop stop,
            @RequestHeader("X-Username") String username) {
        
        if (!userService.isAdmin(username)) {
            return ResponseEntity.status(403).body("Only administrators can modify route stops");
        }
        
        BusRoute updatedRoute = routeService.assignRouteToStop(routeId, stop);
        return updatedRoute != null ? ResponseEntity.ok(updatedRoute) : ResponseEntity.notFound().build();
    }

    @DeleteMapping("/{routeId}/stops/{stopId}")
    public ResponseEntity<?> removeStopFromRoute(
            @PathVariable String routeId,
            @PathVariable String stopId,
            @RequestHeader("X-Username") String username) {
        
        if (!userService.isAdmin(username)) {
            return ResponseEntity.status(403).body("Only administrators can modify route stops");
        }
        
        BusRoute updatedRoute = routeService.removeStopFromRoute(routeId, stopId);
        return updatedRoute != null ? ResponseEntity.ok(updatedRoute) : ResponseEntity.notFound().build();
    }
}
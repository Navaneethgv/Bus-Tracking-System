package com.bustracking.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.bustracking.model.BusLocation;
import com.bustracking.service.BusService;
import com.bustracking.service.UserService;

import java.util.List;

@RestController
@RequestMapping("/api/buses")
public class BusController {

    @Autowired
    private BusService busService;
    
    @Autowired
    private UserService userService;

    @GetMapping
    public ResponseEntity<List<BusLocation>> getAllBuses() {
        List<BusLocation> buses = busService.getAllBuses();
        return ResponseEntity.ok(buses);
    }

    @GetMapping("/{id}")
    public ResponseEntity<BusLocation> getBusById(@PathVariable String id) {
        BusLocation bus = busService.getBusById(id);
        return bus != null ? ResponseEntity.ok(bus) : ResponseEntity.notFound().build();
    }

    @PostMapping
    public ResponseEntity<?> createBus(
            @RequestBody BusLocation busLocation,
            @RequestHeader("X-Username") String username) {
        
        if (!userService.isAdmin(username)) {
            return ResponseEntity.status(403).body("Only administrators can create buses");
        }
        
        BusLocation createdBus = busService.createBus(busLocation);
        return ResponseEntity.status(201).body(createdBus);
    }

    @PutMapping("/{id}")
    public ResponseEntity<?> updateBus(
            @PathVariable String id, 
            @RequestBody BusLocation busLocation,
            @RequestHeader("X-Username") String username) {
        
        if (!userService.isAdmin(username)) {
            return ResponseEntity.status(403).body("Only administrators can update buses");
        }
        
        BusLocation updatedBus = busService.updateBus(id, busLocation);
        return updatedBus != null ? ResponseEntity.ok(updatedBus) : ResponseEntity.notFound().build();
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteBus(
            @PathVariable String id,
            @RequestHeader("X-Username") String username) {
        
        if (!userService.isAdmin(username)) {
            return ResponseEntity.status(403).body("Only administrators can delete buses");
        }
        
        boolean isDeleted = busService.deleteBus(id);
        return isDeleted ? ResponseEntity.noContent().build() : ResponseEntity.notFound().build();
    }
}
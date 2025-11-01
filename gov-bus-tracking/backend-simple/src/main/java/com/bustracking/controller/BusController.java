package com.bustracking.controller;

import com.bustracking.model.BusLocation;
import org.springframework.web.bind.annotation.*;

import java.util.ArrayList;
import java.util.List;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "*")
public class BusController {
    
    private final List<BusLocation> buses = new ArrayList<>();
    
    public BusController() {
        // Initialize with sample data
        buses.add(new BusLocation("BUS001", 37.7749, -122.4194, "In Service"));
        buses.add(new BusLocation("BUS002", 37.7833, -122.4167, "Delayed"));
        buses.add(new BusLocation("BUS003", 37.7694, -122.4862, "On Time"));
        buses.add(new BusLocation("BUS004", 37.7849, -122.4094, "In Service"));
        buses.add(new BusLocation("BUS005", 37.7649, -122.4394, "On Time"));
    }

    @GetMapping("/buses")
    public List<BusLocation> getAllBuses() {
        return buses;
    }

    @GetMapping("/buses/{id}")
    public BusLocation getBusById(@PathVariable String id) {
        return buses.stream()
                .filter(bus -> bus.getId().equals(id))
                .findFirst()
                .orElse(null);
    }
}

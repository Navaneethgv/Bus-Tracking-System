package com.bustracking.service;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.springframework.stereotype.Service;

import com.bustracking.model.BusLocation;
import javax.annotation.PostConstruct;

@Service
public class BusService {
    private final Map<String, BusLocation> buses = new HashMap<>();
    
    @PostConstruct
    public void init() {
        // Add sample bus data
        BusLocation bus1 = new BusLocation();
        bus1.setId("BUS001");
        bus1.setLatitude(37.7749);
        bus1.setLongitude(-122.4194);
        bus1.setStatus("In Service");
        buses.put(bus1.getId(), bus1);
        
        BusLocation bus2 = new BusLocation();
        bus2.setId("BUS002");
        bus2.setLatitude(37.7833);
        bus2.setLongitude(-122.4167);
        bus2.setStatus("Delayed");
        buses.put(bus2.getId(), bus2);
        
        BusLocation bus3 = new BusLocation();
        bus3.setId("BUS003");
        bus3.setLatitude(37.7694);
        bus3.setLongitude(-122.4862);
        bus3.setStatus("On Time");
        buses.put(bus3.getId(), bus3);
    }

    public List<BusLocation> getAllBuses() {
        return new ArrayList<>(buses.values());
    }

    public BusLocation getBusById(String id) {
        return buses.get(id);
    }

    public BusLocation createBus(BusLocation busLocation) {
        buses.put(busLocation.getId(), busLocation);
        return busLocation;
    }

    public BusLocation updateBus(String id, BusLocation busLocation) {
        if (buses.containsKey(id)) {
            buses.put(id, busLocation);
            return busLocation;
        }
        return null;
    }

    public boolean deleteBus(String id) {
        return buses.remove(id) != null;
    }
}
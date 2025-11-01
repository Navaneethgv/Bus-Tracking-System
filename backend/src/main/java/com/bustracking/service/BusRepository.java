package com.bustracking.service;

import com.bustracking.model.BusLocation;
import com.bustracking.model.BusRoute;
import java.util.List;

public interface BusRepository {
    List<BusLocation> findAllBusLocations();
    BusRoute findBusRouteById(Long routeId);
    void save(BusLocation busLocation);
}
package com.bustracking.service;

import com.bustracking.model.BusRoute;
import com.bustracking.model.RouteStop;
import org.springframework.stereotype.Service;

import javax.annotation.PostConstruct;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
public class RouteService {
    private final Map<String, BusRoute> routes = new HashMap<>();

    @PostConstruct
    public void init() {
        // Initialize with sample route data
        List<RouteStop> route1Stops = new ArrayList<>();
        route1Stops.add(new RouteStop("stop1", "Downtown Terminal", 37.7749, -122.4194));
        route1Stops.add(new RouteStop("stop2", "City Center", 37.7833, -122.4167));
        route1Stops.add(new RouteStop("stop3", "University Campus", 37.7694, -122.4862));
        route1Stops.add(new RouteStop("stop4", "Suburban Mall", 37.7831, -122.4039));
        
        BusRoute route1 = new BusRoute("ROUTE001", "Downtown - Suburban Express", route1Stops);
        routes.put(route1.getRouteId(), route1);
    }

    public List<BusRoute> getAllRoutes() {
        return new ArrayList<>(routes.values());
    }

    public BusRoute getRouteById(String id) {
        return routes.get(id);
    }

    public BusRoute createRoute(BusRoute route) {
        routes.put(route.getRouteId(), route);
        return route;
    }

    public BusRoute updateRoute(String id, BusRoute route) {
        if (routes.containsKey(id)) {
            routes.put(id, route);
            return route;
        }
        return null;
    }

    public boolean deleteRoute(String id) {
        return routes.remove(id) != null;
    }

    public BusRoute assignRouteToStop(String routeId, RouteStop stop) {
        BusRoute route = routes.get(routeId);
        if (route != null) {
            List<RouteStop> stops = new ArrayList<>(route.getStops());
            stops.add(stop);
            route.setStops(stops);
            routes.put(routeId, route);
            return route;
        }
        return null;
    }

    public BusRoute removeStopFromRoute(String routeId, String stopId) {
        BusRoute route = routes.get(routeId);
        if (route != null) {
            List<RouteStop> stops = new ArrayList<>(route.getStops());
            stops.removeIf(stop -> stop.getStopId().equals(stopId));
            route.setStops(stops);
            routes.put(routeId, route);
            return route;
        }
        return null;
    }
}
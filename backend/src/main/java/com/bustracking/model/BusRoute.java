package com.bustracking.model;

import java.util.List;

public class BusRoute {
    private String routeId;
    private String routeName;
    private List<RouteStop> stops;

    public BusRoute() {
    }
    
    public BusRoute(String routeId, List<RouteStop> stops) {
        this.routeId = routeId;
        this.stops = stops;
    }
    
    public BusRoute(String routeId, String routeName, List<RouteStop> stops) {
        this.routeId = routeId;
        this.routeName = routeName;
        this.stops = stops;
    }

    public String getRouteId() {
        return routeId;
    }

    public void setRouteId(String routeId) {
        this.routeId = routeId;
    }
    
    public String getRouteName() {
        return routeName;
    }
    
    public void setRouteName(String routeName) {
        this.routeName = routeName;
    }

    public List<RouteStop> getStops() {
        return stops;
    }

    public void setStops(List<RouteStop> stops) {
        this.stops = stops;
    }
}
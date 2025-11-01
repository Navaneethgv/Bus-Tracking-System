package com.bustracking.service;

import com.bustracking.model.User;
import org.springframework.stereotype.Service;

import javax.annotation.PostConstruct;
import java.util.HashMap;
import java.util.Map;

@Service
public class UserService {
    private final Map<String, User> users = new HashMap<>();

    @PostConstruct
    public void init() {
        // Add a default admin user
        User adminUser = new User("admin", "admin123", "ADMIN");
        users.put(adminUser.getUsername(), adminUser);
        
        // Add a regular user
        User regularUser = new User("user", "user123", "USER");
        users.put(regularUser.getUsername(), regularUser);
    }

    public User authenticate(String username, String password) {
        User user = users.get(username);
        if (user != null && user.getPassword().equals(password)) {
            return user;
        }
        return null;
    }

    public User getUserByUsername(String username) {
        return users.get(username);
    }

    public boolean isAdmin(String username) {
        User user = users.get(username);
        return user != null && user.isAdmin();
    }
}
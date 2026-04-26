package com.foodorder.controller;

import com.foodorder.entity.Restaurant;
import com.foodorder.entity.Menu;
import com.foodorder.service.RestaurantService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/restaurants")
@CrossOrigin(origins = "*")
/**
 * RestaurantController
 * REST Controller to expose API endpoints and handle HTTP requests.
 * 
 * Logic Explained:
 * This component handles standard operations for its distinct domain model as per the layered architecture.
 */
public class RestaurantController {
    @Autowired
    private RestaurantService restaurantService;

    @GetMapping
    public ResponseEntity<List<Restaurant>> getAllRestaurants() {
        return ResponseEntity.ok(restaurantService.getAllRestaurants());
    }

    @GetMapping("/{id}")
    public ResponseEntity<Restaurant> getRestaurantById(@PathVariable Long id) {
        return ResponseEntity.ok(restaurantService.getRestaurantById(id));
    }

    @GetMapping("/{id}/menus")
    public ResponseEntity<List<Menu>> getMenusByRestaurant(@PathVariable Long id) {
        return ResponseEntity.ok(restaurantService.getMenusByRestaurant(id));
    }
}

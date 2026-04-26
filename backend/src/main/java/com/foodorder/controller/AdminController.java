package com.foodorder.controller;

import com.foodorder.entity.Menu;
import com.foodorder.entity.Restaurant;
import com.foodorder.repository.MenuRepository;
import com.foodorder.repository.RestaurantRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.Map;

/**
 * AdminController
 * REST Controller to expose API endpoints and handle HTTP requests for Admins.
 * 
 * Logic Explained:
 * This component exposes secured endpoints explicitly for operations regarding Adding
 * and Removing food items in restaurants.
 */
@RestController
@RequestMapping("/api/admin")
@CrossOrigin(origins = "*")
public class AdminController {

    @Autowired
    private MenuRepository menuRepository;

    @Autowired
    private RestaurantRepository restaurantRepository;

    @PostMapping("/menus")
    public ResponseEntity<?> addMenu(@RequestBody Map<String, Object> payload) {
        // Logic for admin to add a food item
        Long restaurantId = Long.valueOf(payload.get("restaurantId").toString());
        Restaurant rest = restaurantRepository.findById(restaurantId).orElseThrow();

        Menu menu = new Menu();
        menu.setName(payload.get("name").toString());
        menu.setDescription(payload.get("description").toString());
        menu.setPrice(Double.valueOf(payload.get("price").toString()));
        menu.setImageUrl(payload.get("imageUrl") != null ? payload.get("imageUrl").toString() : "");
        menu.setRestaurant(rest);

        return ResponseEntity.ok(menuRepository.save(menu));
    }

    @DeleteMapping("/menus/{id}")
    public ResponseEntity<?> removeMenu(@PathVariable Long id) {
        menuRepository.deleteById(id);
        return ResponseEntity.ok("Menu item removed based on availability.");
    }
}

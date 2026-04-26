package com.foodorder.service;

import com.foodorder.entity.Restaurant;
import com.foodorder.entity.Menu;
import com.foodorder.repository.RestaurantRepository;
import com.foodorder.repository.MenuRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
/**
 * RestaurantService
 * Service class containing the core business logic.
 * 
 * Logic Explained:
 * This component handles standard operations for its distinct domain model as per the layered architecture.
 */
public class RestaurantService {
    @Autowired
    private RestaurantRepository restaurantRepository;
    @Autowired
    private MenuRepository menuRepository;

    public List<Restaurant> getAllRestaurants() {
        return restaurantRepository.findAll();
    }

    public Restaurant getRestaurantById(Long id) {
        return restaurantRepository.findById(id).orElseThrow();
    }

    public List<Menu> getMenusByRestaurant(Long restaurantId) {
        Restaurant restaurant = getRestaurantById(restaurantId);
        return restaurant.getMenus();
    }
}

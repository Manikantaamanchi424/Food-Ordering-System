package com.foodorder.service;

import com.foodorder.entity.*;
import com.foodorder.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.ArrayList;

@Service
/**
 * CartService
 * Service class containing the core business logic.
 * 
 * Logic Explained:
 * This component handles standard operations for its distinct domain model as per the layered architecture.
 */
public class CartService {
    @Autowired
    private CartRepository cartRepository;
    @Autowired
    private UserRepository userRepository;
    @Autowired
    private MenuRepository menuRepository;

    public Cart getCartByEmail(String email) {
        User user = userRepository.findByEmail(email).orElseThrow();
        return cartRepository.findByUserId(user.getId()).orElseGet(() -> {
            Cart newCart = new Cart();
            newCart.setUser(user);
            newCart.setItems(new ArrayList<>());
            return cartRepository.save(newCart);
        });
    }

    public Cart addToCart(String email, Long menuId, Integer quantity) {
        Cart cart = getCartByEmail(email);
        Menu menu = menuRepository.findById(menuId).orElseThrow();
        
        // Find existing item
        CartItem existingItem = cart.getItems().stream()
            .filter(item -> item.getMenu().getId().equals(menuId))
            .findFirst().orElse(null);

        if (existingItem != null) {
            existingItem.setQuantity(existingItem.getQuantity() + quantity);
            existingItem.setPrice(menu.getPrice() * existingItem.getQuantity());
        } else {
            CartItem newItem = new CartItem();
            newItem.setCart(cart);
            newItem.setMenu(menu);
            newItem.setQuantity(quantity);
            newItem.setPrice(menu.getPrice() * quantity);
            cart.getItems().add(newItem);
        }
        return cartRepository.save(cart);
    }
}

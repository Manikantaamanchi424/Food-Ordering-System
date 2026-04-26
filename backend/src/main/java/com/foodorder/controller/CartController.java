package com.foodorder.controller;

import com.foodorder.entity.Cart;
import com.foodorder.service.CartService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import java.util.Map;

@RestController
@RequestMapping("/api/cart")
@CrossOrigin(origins = "*")
/**
 * CartController
 * REST Controller to expose API endpoints and handle HTTP requests.
 * 
 * Logic Explained:
 * This component handles standard operations for its distinct domain model as per the layered architecture.
 */
public class CartController {
    @Autowired
    private CartService cartService;

    @GetMapping
    public ResponseEntity<Cart> getCart(Authentication auth) {
        return ResponseEntity.ok(cartService.getCartByEmail(auth.getName()));
    }

    @PostMapping("/add")
    public ResponseEntity<Cart> addToCart(Authentication auth, @RequestBody Map<String, Object> payload) {
        Long menuId = Long.valueOf(payload.get("menuId").toString());
        Integer quantity = Integer.valueOf(payload.get("quantity").toString());
        return ResponseEntity.ok(cartService.addToCart(auth.getName(), menuId, quantity));
    }
}

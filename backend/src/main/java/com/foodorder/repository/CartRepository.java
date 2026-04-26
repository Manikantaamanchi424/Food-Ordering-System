package com.foodorder.repository;

import com.foodorder.entity.Cart;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

/**
 * CartRepository
 * Repository interface for database operations using Spring Data JPA.
 * 
 * Logic Explained:
 * This component handles standard operations for its distinct domain model as per the layered architecture.
 */
public interface CartRepository extends JpaRepository<Cart, Long> {
    Optional<Cart> findByUserId(Long userId);
}

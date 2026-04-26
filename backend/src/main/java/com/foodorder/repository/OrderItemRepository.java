package com.foodorder.repository;

import com.foodorder.entity.OrderItem;
import org.springframework.data.jpa.repository.JpaRepository;

/**
 * OrderItemRepository
 * Repository interface for database operations using Spring Data JPA.
 * 
 * Logic Explained:
 * This component handles standard operations for its distinct domain model as per the layered architecture.
 */
public interface OrderItemRepository extends JpaRepository<OrderItem, Long> {
}

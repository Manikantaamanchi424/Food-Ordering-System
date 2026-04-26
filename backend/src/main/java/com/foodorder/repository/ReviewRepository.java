package com.foodorder.repository;

import com.foodorder.entity.Review;
import org.springframework.data.jpa.repository.JpaRepository;

/**
 * ReviewRepository
 * Repository interface for database operations using Spring Data JPA.
 * 
 * Logic Explained:
 * This component handles standard operations for its distinct domain model as per the layered architecture.
 */
public interface ReviewRepository extends JpaRepository<Review, Long> {
}

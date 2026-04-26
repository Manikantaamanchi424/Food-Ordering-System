package com.foodorder.repository;

import com.foodorder.entity.Address;
import org.springframework.data.jpa.repository.JpaRepository;

/**
 * AddressRepository
 * Repository interface for database operations using Spring Data JPA.
 * 
 * Logic Explained:
 * This component handles standard operations for its distinct domain model as per the layered architecture.
 */
public interface AddressRepository extends JpaRepository<Address, Long> {
}

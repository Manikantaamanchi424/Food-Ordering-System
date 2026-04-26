package com.foodorder.entity;

/**
 * OrderStatus
 * Entity class representing the database structure and relationships.
 * 
 * Logic Explained:
 * This component handles standard operations for its distinct domain model as per the layered architecture.
 */
public enum OrderStatus {
    PENDING, PREPARING, OUT_FOR_DELIVERY, DELIVERED, CANCELLED
}

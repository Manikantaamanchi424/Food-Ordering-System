package com.foodorder.dto;

import lombok.Data;
@Data
/**
 * LoginRequest
 * Data Transfer Object for moving data between client and server.
 * 
 * Logic Explained:
 * This component handles standard operations for its distinct domain model as per the layered architecture.
 */
public class LoginRequest {
    private String email;
    private String password;
}

package com.foodorder.dto;

import lombok.Data;
import com.foodorder.entity.UserRole;

@Data
/**
 * RegisterRequest
 * Data Transfer Object for moving data between client and server.
 * 
 * Logic Explained:
 * This component handles standard operations for its distinct domain model as per the layered architecture.
 */
public class RegisterRequest {
    private String username;
    private String email;
    private String password;
    private UserRole role = UserRole.ROLE_USER;
}

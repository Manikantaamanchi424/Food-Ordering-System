package com.foodorder.dto;

import lombok.Data;
import lombok.AllArgsConstructor;

@Data
@AllArgsConstructor
/**
 * AuthResponse
 * Data Transfer Object for moving data between client and server.
 * 
 * Logic Explained:
 * This component handles standard operations for its distinct domain model as per the layered architecture.
 */
public class AuthResponse {
    private String token;
    private String type = "Bearer";
    private String username;
    private String email;
    private String role;
    
    public AuthResponse(String token, String username, String email, String role) {
        this.token = token;
        this.username = username;
        this.email = email;
        this.role = role;
    }
}

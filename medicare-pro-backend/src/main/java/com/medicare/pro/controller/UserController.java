package com.medicare.pro.controller;

import com.medicare.pro.dto.ApiResponse;
import com.medicare.pro.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

/**
 * Handles all patient/user endpoints.
 *
 * POST /api/v1/user/register
 * POST /api/v1/user/login
 * GET  /api/v1/user/profile         (Bearer token required)
 */
@RestController
@RequestMapping("/api/v1/user")
public class UserController {

    @Autowired
    private UserService userService;

    @PostMapping("/register")
    public ResponseEntity<ApiResponse<?>> register(@RequestBody Map<String, String> body) {
        return ResponseEntity.ok(userService.register(body));
    }

    @PostMapping("/login")
    public ResponseEntity<ApiResponse<?>> login(@RequestBody Map<String, String> body) {
        return ResponseEntity.ok(userService.login(body));
    }

    @GetMapping("/profile")
    public ResponseEntity<ApiResponse<?>> profile(Authentication auth) {
        // auth.getName() is the userId stored in JWT subject
        return ResponseEntity.ok(userService.getProfile(auth.getName()));
    }
}

package org.example.expensetracker.controller;

import org.example.expensetracker.dto.AuthResponse;
import org.example.expensetracker.dto.GoogleOAuthRequest;
import org.example.expensetracker.dto.LoginRequest;
import org.example.expensetracker.dto.SignupRequest;
import org.example.expensetracker.service.AuthService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "http://localhost:5173")
public class AuthController {

    @Autowired
    private AuthService authService;

    @PostMapping("/signup")
    public ResponseEntity<?> signup(@RequestBody SignupRequest request) {
        authService.signup(request);
        return ResponseEntity.ok("User registered successfully");
    }

    @PostMapping("/login")
    public ResponseEntity<AuthResponse> login(@RequestBody LoginRequest request) {
        return ResponseEntity.ok(authService.login(request));
    }

    @PostMapping("/google-login")
    public ResponseEntity<AuthResponse> googleLogin(@RequestBody GoogleOAuthRequest request) {
        return ResponseEntity.ok(authService.googleOAuthLogin(request));
    }
}


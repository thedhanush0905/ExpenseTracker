package org.example.expensetracker.service;

import org.example.expensetracker.dto.AuthResponse;
import org.example.expensetracker.dto.GoogleOAuthRequest;
import org.example.expensetracker.dto.LoginRequest;
import org.example.expensetracker.dto.SignupRequest;
import org.example.expensetracker.model.User;
import org.example.expensetracker.repository.UserRepository;
import org.example.expensetracker.security.JwtUtil;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class AuthService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private JwtUtil jwtUtil;

    @Autowired
    private PasswordEncoder encoder;

    public void signup(SignupRequest request) {
        if (userRepository.existsByEmail(request.email)) {
            throw new RuntimeException("Email already exists");
        }

        User user = new User();
        user.setName(request.name);
        user.setEmail(request.email);
        user.setPassword(encoder.encode(request.password));

        userRepository.save(user);
    }

    public AuthResponse login(LoginRequest request) {
        User user = userRepository.findByEmail(request.email)
                .orElseThrow(() -> new RuntimeException("Invalid credentials"));

        if (!encoder.matches(request.password, user.getPassword())) {
            throw new RuntimeException("Invalid credentials");
        }

        String token = jwtUtil.generateToken(user.getEmail());
        return new AuthResponse(token);
    }

    public AuthResponse googleOAuthLogin(GoogleOAuthRequest request) {
        // Find or create user
        User user = userRepository.findByEmail(request.email)
                .orElseGet(() -> {
                    User newUser = new User();
                    newUser.setName(request.name);
                    newUser.setEmail(request.email);
                    // Set a random password for OAuth users (they won't use it)
                    newUser.setPassword(encoder.encode(java.util.UUID.randomUUID().toString()));
                    return userRepository.save(newUser);
                });

        String token = jwtUtil.generateToken(user.getEmail());
        return new AuthResponse(token);
    }
}

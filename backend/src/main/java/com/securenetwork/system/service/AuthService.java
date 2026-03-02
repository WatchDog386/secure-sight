package com.securenetwork.system.service;

import com.securenetwork.system.dto.LoginRequest;
import com.securenetwork.system.dto.LoginResponse;
import com.securenetwork.system.entity.User;
import com.securenetwork.system.repository.UserRepository;
import com.securenetwork.system.security.JwtService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class AuthService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Autowired
    private JwtService jwtService;

    public LoginResponse login(LoginRequest loginRequest) {
        User user = userRepository.findByUsername(loginRequest.getUsername())
                .orElseThrow(() -> new RuntimeException("Invalid username or password"));

        if (!passwordEncoder.matches(loginRequest.getPassword(), user.getPasswordHash())) {
            throw new RuntimeException("Invalid username or password");
        }

        if (user.getStatus() == User.UserStatus.LOCKED) {
            throw new RuntimeException("User account is locked");
        }

        String token = jwtService.generateToken(user.getUsername());

        return LoginResponse.builder()
                .token(token)
                .expiresIn(jwtService.getExpirationTime() / 1000) // Convert to seconds
                .username(user.getUsername())
                .role(user.getRole().toString())
                .email(user.getEmail())
                .fullName(user.getFullName())
                .build();
    }

    public User getUserByUsername(String username) {
        return userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User not found"));
    }
}

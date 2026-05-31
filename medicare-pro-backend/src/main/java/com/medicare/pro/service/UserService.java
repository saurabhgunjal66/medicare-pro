package com.medicare.pro.service;

import com.medicare.pro.dto.ApiResponse;
import com.medicare.pro.entity.User;
import com.medicare.pro.repository.UserRepository;
import com.medicare.pro.security.JwtUtil;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.HashMap;
import java.util.Map;
import java.util.Optional;

@Service
public class UserService {

    @Autowired private UserRepository userRepository;
    @Autowired private PasswordEncoder passwordEncoder;
    @Autowired private JwtUtil jwtUtil;

    public ApiResponse<?> register(Map<String, String> body) {
        String name     = body.get("name");
        String email    = body.get("email");
        String password = body.get("password");

        if (name == null || email == null || password == null)
            return ApiResponse.fail("All fields are required.");

        if (userRepository.existsByEmail(email))
            return ApiResponse.fail("Email already registered.");

        User user = User.builder()
                .name(name)
                .email(email)
                .password(passwordEncoder.encode(password))
                .build();
        userRepository.save(user);

        return ApiResponse.ok("Registration successful!", null);
    }

    public ApiResponse<?> login(Map<String, String> body) {
        String email    = body.get("email");
        String password = body.get("password");

        Optional<User> opt = userRepository.findByEmail(email);
        if (opt.isEmpty())
            return ApiResponse.fail("Invalid email or password.");

        User user = opt.get();
        if (!passwordEncoder.matches(password, user.getPassword()))
            return ApiResponse.fail("Invalid email or password.");

        String token = jwtUtil.generateToken(user.getId().toString(), "USER");
        return ApiResponse.ok("Login successful!", null, token);
    }

    public ApiResponse<?> getProfile(String userId) {
        Optional<User> opt = userRepository.findById(Long.parseLong(userId));
        if (opt.isEmpty()) return ApiResponse.fail("User not found.");

        User user = opt.get();
        Map<String, Object> data = new HashMap<>();
        data.put("id",    user.getId());
        data.put("name",  user.getName());
        data.put("email", user.getEmail());
        return ApiResponse.ok("Profile fetched.", data);
    }
}

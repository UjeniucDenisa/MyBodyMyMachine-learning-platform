package com.example.backend_mybodymymachine.controller;

import com.example.backend_mybodymymachine.dto.LoginRequest;
import com.example.backend_mybodymymachine.dto.UserResponse;
import com.example.backend_mybodymymachine.model.User;
import com.example.backend_mybodymymachine.service.UserService;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/auth")
public class AuthController {

    private final UserService userService;

    public AuthController(UserService userService) {
        this.userService = userService;
    }

    @PostMapping("/login")
    public UserResponse login(@RequestBody LoginRequest request) {
        User user = userService.login(request);
        return new UserResponse(user.getId(), user.getUsername(), user.getRole());
    }
}

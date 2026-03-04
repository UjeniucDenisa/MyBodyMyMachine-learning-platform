package com.example.backend_mybodymymachine.controller;

import com.example.backend_mybodymymachine.dto.UserCreateRequest;
import com.example.backend_mybodymymachine.model.User;
import com.example.backend_mybodymymachine.service.UserService;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/users")
public class UserController {

    private final UserService userService;

    public UserController(UserService userService) {
        this.userService = userService;
    }

    @PostMapping
    public User createUser(@RequestBody UserCreateRequest request) {

        User user = new User();
        user.setUsername(request.getUsername());
        user.setPassword(request.getPassword()); // parola simplă
        user.setRole(request.getRole());

        return userService.createUser(user);
    }
}

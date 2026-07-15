package com.netflix.controller;

import com.netflix.dto.RegisterRequest;
import com.netflix.dto.UserResponse;
import com.netflix.service.UserService;

import jakarta.validation.Valid;

import lombok.RequiredArgsConstructor;

import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/users")
@RequiredArgsConstructor
public class UserController {

    private final UserService userService;

    @PostMapping("/register")
    public UserResponse register(
            @Valid
            @RequestBody RegisterRequest request) {

        return userService.register(request);

    }

}


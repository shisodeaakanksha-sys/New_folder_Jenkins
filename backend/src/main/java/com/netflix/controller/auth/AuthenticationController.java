package com.netflix.controller.auth;

import com.netflix.dto.auth.AuthenticationResponse;
import com.netflix.dto.auth.LoginRequest;
import com.netflix.service.auth.AuthenticationService;

import lombok.RequiredArgsConstructor;

import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/auth")
@RequiredArgsConstructor
public class AuthenticationController {

    private final AuthenticationService authenticationService;

    @PostMapping("/login")
    public AuthenticationResponse login(
            @RequestBody LoginRequest request) {

        return authenticationService.login(request);

    }

}


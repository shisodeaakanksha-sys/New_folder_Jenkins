package com.netflix.service.auth;

import com.netflix.dto.auth.AuthenticationResponse;
import com.netflix.dto.auth.LoginRequest;

public interface AuthenticationService {

    AuthenticationResponse login(LoginRequest request);

}


package com.netflix.service;

import com.netflix.dto.RegisterRequest;
import com.netflix.dto.UserResponse;

public interface UserService {

    UserResponse register(RegisterRequest request);

}

package com.propertyconsultancy.dto.response;

import com.propertyconsultancy.enums.UserRole;
import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class AuthResponse {
    private String token;
    private String id;
    private String email;
    private String firstName;
    private String lastName;
    private UserRole role;
    private String phone;
}

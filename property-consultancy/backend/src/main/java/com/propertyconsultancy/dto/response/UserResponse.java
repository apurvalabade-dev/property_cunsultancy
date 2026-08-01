package com.propertyconsultancy.dto.response;

import com.propertyconsultancy.enums.UserRole;
import lombok.Builder;
import lombok.Data;

import java.time.LocalDateTime;

@Data
@Builder
public class UserResponse {
    private String id;
    private String firstName;
    private String lastName;
    private String email;
    private UserRole role;
    private String phone;
    private Boolean active;
    private LocalDateTime createdAt;
}

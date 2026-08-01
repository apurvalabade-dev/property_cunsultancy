package com.propertyconsultancy.dto.request;

import com.propertyconsultancy.enums.ClientType;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

import java.math.BigDecimal;

@Data
public class ClientRequest {

    @NotBlank(message = "First name is required")
    private String firstName;

    @NotBlank(message = "Last name is required")
    private String lastName;

    @NotBlank(message = "Email is required")
    @Email(message = "Invalid email format")
    private String email;

    @NotBlank(message = "Phone is required")
    private String phone;

    private String address;

    @NotNull(message = "Client type is required")
    private ClientType clientType;

    private String preferredCity;
    private String preferredPropertyType;
    private BigDecimal budgetMin;
    private BigDecimal budgetMax;
    private String notes;

    @NotBlank(message = "Agent ID is required")
    private String agentId;
}

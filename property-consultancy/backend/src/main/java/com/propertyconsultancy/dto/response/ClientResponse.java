package com.propertyconsultancy.dto.response;

import com.propertyconsultancy.enums.ClientType;
import lombok.Builder;
import lombok.Data;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Data
@Builder
public class ClientResponse {
    private Long id;
    private String firstName;
    private String lastName;
    private String email;
    private String phone;
    private String address;
    private ClientType clientType;
    private String preferredCity;
    private String preferredPropertyType;
    private BigDecimal budgetMin;
    private BigDecimal budgetMax;
    private String notes;
    private String agentId;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}

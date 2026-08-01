package com.propertyconsultancy.dto.request;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

import java.time.LocalDateTime;

@Data
public class InquiryRequest {

    @NotNull(message = "Property ID is required")
    private Long propertyId;

    @NotNull(message = "Client ID is required")
    private Long clientId;

    @NotBlank(message = "Agent ID is required")
    private String agentId;

    private String message;
    private LocalDateTime followUpDate;
    private String followUpNotes;
}

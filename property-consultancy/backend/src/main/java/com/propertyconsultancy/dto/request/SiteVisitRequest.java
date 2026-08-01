package com.propertyconsultancy.dto.request;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

import java.time.LocalDate;
import java.time.LocalTime;

@Data
public class SiteVisitRequest {

    private Long inquiryId;

    @NotNull(message = "Property ID is required")
    private Long propertyId;

    @NotNull(message = "Client ID is required")
    private Long clientId;

    @NotBlank(message = "Agent ID is required")
    private String agentId;

    @NotNull(message = "Visit date is required")
    private LocalDate visitDate;

    private LocalTime visitTime;
    private String notes;
}

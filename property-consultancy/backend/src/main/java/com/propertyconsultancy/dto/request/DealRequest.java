package com.propertyconsultancy.dto.request;

import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

import java.math.BigDecimal;
import java.time.LocalDate;

@Data
public class DealRequest {

    @NotNull(message = "Property ID is required")
    private Long propertyId;

    @NotNull(message = "Client ID is required")
    private Long clientId;

    @NotBlank(message = "Agent ID is required")
    private String agentId;

    private Long inquiryId;

    @NotNull(message = "Final price is required")
    @DecimalMin(value = "0.0", inclusive = false, message = "Price must be greater than 0")
    private BigDecimal finalPrice;

    private LocalDate dealDate;
    private String notes;
}

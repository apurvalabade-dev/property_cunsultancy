package com.propertyconsultancy.dto.request;

import com.propertyconsultancy.enums.PropertyStatus;
import com.propertyconsultancy.enums.PropertyType;
import jakarta.validation.constraints.*;
import lombok.Data;

import java.math.BigDecimal;

@Data
public class PropertyRequest {

    @NotBlank(message = "Title is required")
    private String title;

    private String description;

    @NotNull(message = "Property type is required")
    private PropertyType type;

    @NotNull(message = "Price is required")
    @DecimalMin(value = "0.0", inclusive = false, message = "Price must be greater than 0")
    private BigDecimal price;

    @NotBlank(message = "City is required")
    private String city;

    private String locality;
    private Double areaSqft;
    private Integer bedrooms;
    private Integer bathrooms;

    @NotNull(message = "Status is required")
    private PropertyStatus status;

    @NotBlank(message = "Agent ID is required")
    private String agentId;
}
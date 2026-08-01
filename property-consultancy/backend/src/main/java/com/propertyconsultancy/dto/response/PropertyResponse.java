package com.propertyconsultancy.dto.response;

import com.propertyconsultancy.enums.PropertyStatus;
import com.propertyconsultancy.enums.PropertyType;
import lombok.Builder;
import lombok.Data;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

@Data
@Builder
public class PropertyResponse {
    private Long id;
    private String title;
    private String description;
    private PropertyType type;
    private BigDecimal price;
    private String city;
    private String locality;
    private Double areaSqft;
    private Integer bedrooms;
    private Integer bathrooms;
    private PropertyStatus status;
    private String agentId;
    private List<PropertyImageResponse> images;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}
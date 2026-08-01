package com.propertyconsultancy.dto.response;

import lombok.Builder;
import lombok.Data;

import java.time.LocalDateTime;

@Data
@Builder
public class SavedPropertyResponse {
    private Long id;
    private String customerId;
    private Long propertyId;
    private String propertyTitle;
    private String propertyCity;
    private String propertyType;
    private Double propertyPrice;
    private String propertyStatus;
    private LocalDateTime savedAt;
}

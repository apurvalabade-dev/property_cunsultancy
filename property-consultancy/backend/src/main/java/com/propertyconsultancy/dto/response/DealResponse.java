package com.propertyconsultancy.dto.response;

import com.propertyconsultancy.enums.DealStatus;
import lombok.Builder;
import lombok.Data;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Data
@Builder
public class DealResponse {
    private Long id;
    private Long propertyId;
    private String propertyTitle;
    private Long clientId;
    private String clientName;
    private String agentId;
    private Long inquiryId;
    private BigDecimal finalPrice;
    private LocalDate dealDate;
    private DealStatus status;
    private String notes;
    private CommissionResponse commission;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}

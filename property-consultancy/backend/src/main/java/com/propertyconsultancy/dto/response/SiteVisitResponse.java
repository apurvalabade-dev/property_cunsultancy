package com.propertyconsultancy.dto.response;

import com.propertyconsultancy.enums.VisitStatus;
import lombok.Builder;
import lombok.Data;

import java.time.LocalDate;
import java.time.LocalTime;
import java.time.LocalDateTime;

@Data
@Builder
public class SiteVisitResponse {
    private Long id;
    private Long inquiryId;
    private Long propertyId;
    private String propertyTitle;
    private String propertyCity;
    private Long clientId;
    private String clientName;
    private String clientPhone;
    private String agentId;
    private LocalDate visitDate;
    private LocalTime visitTime;
    private VisitStatus status;
    private String notes;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}

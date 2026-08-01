package com.propertyconsultancy.dto.response;

import com.propertyconsultancy.enums.InquiryStatus;
import lombok.Builder;
import lombok.Data;

import java.time.LocalDateTime;

@Data
@Builder
public class InquiryResponse {
    private Long id;
    private Long propertyId;
    private String propertyTitle;
    private String propertyCity;
    private Long clientId;
    private String clientName;
    private String clientPhone;
    private String agentId;
    private String message;
    private InquiryStatus status;
    private LocalDateTime followUpDate;
    private String followUpNotes;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}

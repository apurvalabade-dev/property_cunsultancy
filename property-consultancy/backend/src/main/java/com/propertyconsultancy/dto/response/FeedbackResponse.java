package com.propertyconsultancy.dto.response;

import lombok.Builder;
import lombok.Data;

import java.time.LocalDateTime;

@Data
@Builder
public class FeedbackResponse {
    private Long id;
    private Long propertyId;
    private String customerId;
    private String customerName;
    private String comment;
    private Integer rating;
    private LocalDateTime createdAt;
}

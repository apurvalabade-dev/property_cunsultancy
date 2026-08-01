package com.propertyconsultancy.dto.response;

import com.propertyconsultancy.enums.PaymentStatus;
import lombok.Builder;
import lombok.Data;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Data
@Builder
public class CommissionResponse {
    private Long id;
    private Long dealId;
    private String agentId;
    private BigDecimal commissionRate;
    private BigDecimal commissionAmount;
    private PaymentStatus paidStatus;
    private LocalDateTime createdAt;
}

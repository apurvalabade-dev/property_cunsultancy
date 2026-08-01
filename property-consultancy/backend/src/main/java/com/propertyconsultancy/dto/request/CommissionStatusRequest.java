package com.propertyconsultancy.dto.request;

import com.propertyconsultancy.enums.PaymentStatus;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
public class CommissionStatusRequest {

    @NotNull(message = "Payment status is required")
    private PaymentStatus paidStatus;
}

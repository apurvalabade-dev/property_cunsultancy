package com.propertyconsultancy.dto.request;

import com.propertyconsultancy.enums.DealStatus;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
public class DealStatusRequest {

    @NotNull(message = "Status is required")
    private DealStatus status;
}

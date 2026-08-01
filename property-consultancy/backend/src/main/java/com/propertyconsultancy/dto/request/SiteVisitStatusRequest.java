package com.propertyconsultancy.dto.request;

import com.propertyconsultancy.enums.VisitStatus;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
public class SiteVisitStatusRequest {

    @NotNull(message = "Status is required")
    private VisitStatus status;

    private String notes;
}

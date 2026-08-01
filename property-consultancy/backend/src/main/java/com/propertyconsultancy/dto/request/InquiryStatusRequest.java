package com.propertyconsultancy.dto.request;

import com.propertyconsultancy.enums.InquiryStatus;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

import java.time.LocalDateTime;

@Data
public class InquiryStatusRequest {

    @NotNull(message = "Status is required")
    private InquiryStatus status;

    private LocalDateTime followUpDate;
    private String followUpNotes;
}

package com.propertyconsultancy.dto.response;

import com.propertyconsultancy.enums.AppointmentStatus;
import lombok.Builder;
import lombok.Data;

import java.time.LocalDate;
import java.time.LocalTime;
import java.time.LocalDateTime;

@Data
@Builder
public class AppointmentResponse {
    private Long id;
    private Long propertyId;
    private String propertyTitle;
    private String propertyCity;
    private String customerId;
    private String customerName;
    private String customerEmail;
    private String customerPhone;
    private String agentId;
    private LocalDate appointmentDate;
    private LocalTime appointmentTime;
    private String message;
    private AppointmentStatus status;
    private LocalDateTime createdAt;
}

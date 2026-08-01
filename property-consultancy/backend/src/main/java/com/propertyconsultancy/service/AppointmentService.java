package com.propertyconsultancy.service;

import com.propertyconsultancy.dto.request.AppointmentRequest;
import com.propertyconsultancy.dto.response.AppointmentResponse;
import com.propertyconsultancy.enums.AppointmentStatus;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

public interface AppointmentService {
    AppointmentResponse create(AppointmentRequest request);
    AppointmentResponse getById(Long id);
    Page<AppointmentResponse> getByCustomer(String customerId, Pageable pageable);
    Page<AppointmentResponse> getByAgent(String agentId, Pageable pageable);
    Page<AppointmentResponse> getAll(Pageable pageable);
    AppointmentResponse updateStatus(Long id, AppointmentStatus status);
    void delete(Long id);
}

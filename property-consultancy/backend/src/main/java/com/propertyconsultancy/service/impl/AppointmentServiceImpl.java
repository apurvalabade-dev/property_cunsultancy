package com.propertyconsultancy.service.impl;

import com.propertyconsultancy.dto.request.AppointmentRequest;
import com.propertyconsultancy.dto.response.AppointmentResponse;
import com.propertyconsultancy.entity.Appointment;
import com.propertyconsultancy.entity.Property;
import com.propertyconsultancy.enums.AppointmentStatus;
import com.propertyconsultancy.exception.ResourceNotFoundException;
import com.propertyconsultancy.repository.AppointmentRepository;
import com.propertyconsultancy.repository.PropertyRepository;
import com.propertyconsultancy.service.AppointmentService;
import com.propertyconsultancy.service.EmailService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class AppointmentServiceImpl implements AppointmentService {

    private final AppointmentRepository appointmentRepository;
    private final PropertyRepository propertyRepository;
    private final EmailService emailService;

    @Override
    @Transactional
    public AppointmentResponse create(AppointmentRequest request) {
        Property property = propertyRepository.findById(request.getPropertyId())
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Property not found with id: " + request.getPropertyId()));

        Appointment appointment = Appointment.builder()
                .property(property)
                .customerId(request.getCustomerId())
                .customerName(request.getCustomerName())
                .customerEmail(request.getCustomerEmail())
                .customerPhone(request.getCustomerPhone())
                .agentId(property.getAgentId())
                .appointmentDate(request.getAppointmentDate())
                .appointmentTime(request.getAppointmentTime())
                .message(request.getMessage())
                .build();

        appointment = appointmentRepository.save(appointment);

        // Send emails async
        emailService.sendAppointmentConfirmationToCustomer(appointment);
        // Note: agent email would come from AuthSphere in Phase 8
        // For now log it
        emailService.sendAppointmentNotificationToAgent(appointment,
                "agent-placeholder@propconsult.com");

        return toResponse(appointment);
    }

    @Override
    public AppointmentResponse getById(Long id) {
        return toResponse(findById(id));
    }

    @Override
    public Page<AppointmentResponse> getByCustomer(String customerId, Pageable pageable) {
        return appointmentRepository.findByCustomerId(customerId, pageable)
                .map(this::toResponse);
    }

    @Override
    public Page<AppointmentResponse> getByAgent(String agentId, Pageable pageable) {
        return appointmentRepository.findByAgentId(agentId, pageable)
                .map(this::toResponse);
    }

    @Override
    public Page<AppointmentResponse> getAll(Pageable pageable) {
        return appointmentRepository.findAll(pageable).map(this::toResponse);
    }

    @Override
    @Transactional
    public AppointmentResponse updateStatus(Long id, AppointmentStatus status) {
        Appointment appointment = findById(id);
        appointment.setStatus(status);
        return toResponse(appointmentRepository.save(appointment));
    }

    @Override
    @Transactional
    public void delete(Long id) {
        appointmentRepository.delete(findById(id));
    }

    private Appointment findById(Long id) {
        return appointmentRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Appointment not found with id: " + id));
    }

    private AppointmentResponse toResponse(Appointment a) {
        return AppointmentResponse.builder()
                .id(a.getId())
                .propertyId(a.getProperty().getId())
                .propertyTitle(a.getProperty().getTitle())
                .propertyCity(a.getProperty().getCity())
                .customerId(a.getCustomerId())
                .customerName(a.getCustomerName())
                .customerEmail(a.getCustomerEmail())
                .customerPhone(a.getCustomerPhone())
                .agentId(a.getAgentId())
                .appointmentDate(a.getAppointmentDate())
                .appointmentTime(a.getAppointmentTime())
                .message(a.getMessage())
                .status(a.getStatus())
                .createdAt(a.getCreatedAt())
                .build();
    }
}

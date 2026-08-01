package com.propertyconsultancy.repository;

import com.propertyconsultancy.entity.Appointment;
import com.propertyconsultancy.enums.AppointmentStatus;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface AppointmentRepository extends JpaRepository<Appointment, Long> {
    Page<Appointment> findByCustomerId(String customerId, Pageable pageable);
    Page<Appointment> findByAgentId(String agentId, Pageable pageable);
    Page<Appointment> findByPropertyId(Long propertyId, Pageable pageable);
    long countByAgentIdAndStatus(String agentId, AppointmentStatus status);
    long countByStatus(AppointmentStatus status);
}

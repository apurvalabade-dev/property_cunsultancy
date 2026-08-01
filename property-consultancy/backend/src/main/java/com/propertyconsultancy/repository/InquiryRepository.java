package com.propertyconsultancy.repository;

import com.propertyconsultancy.entity.Inquiry;
import com.propertyconsultancy.enums.InquiryStatus;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface InquiryRepository extends JpaRepository<Inquiry, Long> {
    Page<Inquiry> findByAgentId(String agentId, Pageable pageable);
    Page<Inquiry> findByPropertyId(Long propertyId, Pageable pageable);
    Page<Inquiry> findByClientId(Long clientId, Pageable pageable);
    long countByStatus(InquiryStatus status);
    long countByAgentIdAndStatus(String agentId, InquiryStatus status);
}

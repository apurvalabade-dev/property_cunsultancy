package com.propertyconsultancy.repository;

import com.propertyconsultancy.entity.SiteVisit;
import com.propertyconsultancy.enums.VisitStatus;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;

@Repository
public interface SiteVisitRepository extends JpaRepository<SiteVisit, Long> {
    Page<SiteVisit> findByAgentId(String agentId, Pageable pageable);
    Page<SiteVisit> findByPropertyId(Long propertyId, Pageable pageable);
    Page<SiteVisit> findByClientId(Long clientId, Pageable pageable);
    List<SiteVisit> findByVisitDateBetween(LocalDate start, LocalDate end);
    List<SiteVisit> findByAgentIdAndVisitDateBetween(String agentId, LocalDate start, LocalDate end);
    long countByAgentIdAndVisitDateBetween(String agentId, LocalDate start, LocalDate end);
    long countByVisitDateBetween(LocalDate start, LocalDate end);
}

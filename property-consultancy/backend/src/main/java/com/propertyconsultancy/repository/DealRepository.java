package com.propertyconsultancy.repository;

import com.propertyconsultancy.entity.Deal;
import com.propertyconsultancy.enums.DealStatus;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.math.BigDecimal;
import java.util.List;

@Repository
public interface DealRepository extends JpaRepository<Deal, Long> {
    Page<Deal> findByAgentId(String agentId, Pageable pageable);
    Page<Deal> findByStatus(DealStatus status, Pageable pageable);
    List<Deal> findByAgentIdAndStatus(String agentId, DealStatus status);
    long countByStatus(DealStatus status);
    long countByAgentIdAndStatus(String agentId, DealStatus status);

    @Query("SELECT COALESCE(SUM(d.finalPrice), 0) FROM Deal d WHERE d.status = 'CLOSED'")
    BigDecimal sumClosedDealRevenue();

    @Query("SELECT COALESCE(SUM(d.finalPrice), 0) FROM Deal d WHERE d.agentId = :agentId AND d.status = 'CLOSED'")
    BigDecimal sumClosedDealRevenueByAgent(String agentId);
}

package com.propertyconsultancy.repository;

import com.propertyconsultancy.entity.Commission;
import com.propertyconsultancy.enums.PaymentStatus;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.math.BigDecimal;

@Repository
public interface CommissionRepository extends JpaRepository<Commission, Long> {
    Page<Commission> findByAgentId(String agentId, Pageable pageable);
    Page<Commission> findByPaidStatus(PaymentStatus paidStatus, Pageable pageable);

    @Query("SELECT COALESCE(SUM(c.commissionAmount), 0) FROM Commission c WHERE c.agentId = :agentId")
    BigDecimal sumCommissionByAgent(String agentId);

    @Query("SELECT COALESCE(SUM(c.commissionAmount), 0) FROM Commission c WHERE c.paidStatus = 'PAID'")
    BigDecimal sumPaidCommissions();
}

package com.propertyconsultancy.service.impl;

import com.propertyconsultancy.dto.response.AdminDashboardResponse;
import com.propertyconsultancy.dto.response.AgentDashboardResponse;
import com.propertyconsultancy.enums.ClientType;
import com.propertyconsultancy.enums.DealStatus;
import com.propertyconsultancy.enums.InquiryStatus;
import com.propertyconsultancy.enums.PropertyStatus;
import com.propertyconsultancy.repository.ClientRepository;
import com.propertyconsultancy.repository.CommissionRepository;
import com.propertyconsultancy.repository.DealRepository;
import com.propertyconsultancy.repository.InquiryRepository;
import com.propertyconsultancy.repository.PropertyRepository;
import com.propertyconsultancy.repository.SiteVisitRepository;
import com.propertyconsultancy.service.DashboardService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.time.LocalDate;

@Service
@RequiredArgsConstructor
public class DashboardServiceImpl implements DashboardService {

    private final PropertyRepository propertyRepository;
    private final ClientRepository clientRepository;
    private final InquiryRepository inquiryRepository;
    private final SiteVisitRepository siteVisitRepository;
    private final DealRepository dealRepository;
    private final CommissionRepository commissionRepository;

    @Override
    public AdminDashboardResponse getAdminDashboard() {
        LocalDate firstOfMonth = LocalDate.now().withDayOfMonth(1);
        LocalDate today = LocalDate.now();

        return AdminDashboardResponse.builder()
                .totalProperties(propertyRepository.count())
                .availableProperties(propertyRepository.countByStatus(PropertyStatus.AVAILABLE))
                .soldProperties(propertyRepository.countByStatus(PropertyStatus.SOLD))
                .rentedProperties(propertyRepository.countByStatus(PropertyStatus.RENTED))
                .totalClients(clientRepository.count())
                .totalBuyers(clientRepository.countByClientType(ClientType.BUYER))
                .totalSellers(clientRepository.countByClientType(ClientType.SELLER))
                .activeInquiries(inquiryRepository.countByStatus(InquiryStatus.NEW)
                        + inquiryRepository.countByStatus(InquiryStatus.FOLLOW_UP))
                .closedInquiries(inquiryRepository.countByStatus(InquiryStatus.CLOSED))
                .visitsThisMonth(siteVisitRepository.countByVisitDateBetween(firstOfMonth, today))
                .totalDeals(dealRepository.count())
                .closedDeals(dealRepository.countByStatus(DealStatus.CLOSED))
                .cancelledDeals(dealRepository.countByStatus(DealStatus.CANCELLED))
                .totalRevenue(dealRepository.sumClosedDealRevenue())
                .totalCommissionPaid(commissionRepository.sumPaidCommissions())
                .build();
    }

    @Override
    public AgentDashboardResponse getAgentDashboard(String agentId) {
        LocalDate firstOfMonth = LocalDate.now().withDayOfMonth(1);
        LocalDate today = LocalDate.now();

        return AgentDashboardResponse.builder()
                .myProperties(propertyRepository.countByAgentId(agentId))
                .myClients(clientRepository.countByAgentId(agentId))
                .myActiveInquiries(
                        inquiryRepository.countByAgentIdAndStatus(agentId, InquiryStatus.NEW)
                        + inquiryRepository.countByAgentIdAndStatus(agentId, InquiryStatus.FOLLOW_UP))
                .myClosedInquiries(
                        inquiryRepository.countByAgentIdAndStatus(agentId, InquiryStatus.CLOSED))
                .myVisitsThisMonth(
                        siteVisitRepository.countByAgentIdAndVisitDateBetween(agentId, firstOfMonth, today))
                .myTotalDeals(dealRepository.findByAgentId(agentId,
                        org.springframework.data.domain.Pageable.unpaged()).getTotalElements())
                .myClosedDeals(dealRepository.countByAgentIdAndStatus(agentId, DealStatus.CLOSED))
                .myRevenue(dealRepository.sumClosedDealRevenueByAgent(agentId))
                .myCommissionEarned(commissionRepository.sumCommissionByAgent(agentId))
                .build();
    }
}

package com.propertyconsultancy.dto.response;

import lombok.Builder;
import lombok.Data;

import java.math.BigDecimal;

@Data
@Builder
public class AdminDashboardResponse {
    private long totalProperties;
    private long availableProperties;
    private long soldProperties;
    private long rentedProperties;
    private long totalClients;
    private long totalBuyers;
    private long totalSellers;
    private long activeInquiries;
    private long closedInquiries;
    private long visitsThisMonth;
    private long totalDeals;
    private long closedDeals;
    private long cancelledDeals;
    private BigDecimal totalRevenue;
    private BigDecimal totalCommissionPaid;
}

package com.propertyconsultancy.dto.response;

import lombok.Builder;
import lombok.Data;

import java.math.BigDecimal;

@Data
@Builder
public class AgentDashboardResponse {
    private long myProperties;
    private long myClients;
    private long myActiveInquiries;
    private long myClosedInquiries;
    private long myVisitsThisMonth;
    private long myTotalDeals;
    private long myClosedDeals;
    private BigDecimal myRevenue;
    private BigDecimal myCommissionEarned;
}

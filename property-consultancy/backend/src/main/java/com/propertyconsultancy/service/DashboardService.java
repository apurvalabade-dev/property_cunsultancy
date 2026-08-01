package com.propertyconsultancy.service;

import com.propertyconsultancy.dto.response.AdminDashboardResponse;
import com.propertyconsultancy.dto.response.AgentDashboardResponse;

public interface DashboardService {
    AdminDashboardResponse getAdminDashboard();
    AgentDashboardResponse getAgentDashboard(String agentId);
}

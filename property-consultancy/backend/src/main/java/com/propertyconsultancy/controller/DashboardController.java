package com.propertyconsultancy.controller;

import com.propertyconsultancy.dto.response.AdminDashboardResponse;
import com.propertyconsultancy.dto.response.AgentDashboardResponse;
import com.propertyconsultancy.service.DashboardService;
import com.propertyconsultancy.util.ApiResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/dashboard")
@RequiredArgsConstructor
public class DashboardController {

    private final DashboardService dashboardService;

    @GetMapping("/admin")
    public ResponseEntity<ApiResponse<AdminDashboardResponse>> getAdminDashboard() {
        return ResponseEntity.ok(ApiResponse.success(
                dashboardService.getAdminDashboard()));
    }

    @GetMapping("/agent")
    public ResponseEntity<ApiResponse<AgentDashboardResponse>> getAgentDashboard(
            @RequestParam String agentId) {
        return ResponseEntity.ok(ApiResponse.success(
                dashboardService.getAgentDashboard(agentId)));
    }
}

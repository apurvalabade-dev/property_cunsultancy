package com.propertyconsultancy.controller;

import com.propertyconsultancy.dto.request.CommissionStatusRequest;
import com.propertyconsultancy.dto.response.CommissionResponse;
import com.propertyconsultancy.service.CommissionService;
import com.propertyconsultancy.util.ApiResponse;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.web.PageableDefault;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/commissions")
@RequiredArgsConstructor
public class CommissionController {

    private final CommissionService commissionService;

    @GetMapping
    public ResponseEntity<ApiResponse<Page<CommissionResponse>>> getAll(
            @PageableDefault(size = 10) Pageable pageable) {
        return ResponseEntity.ok(ApiResponse.success(
                commissionService.getAll(pageable)));
    }

    @GetMapping("/my")
    public ResponseEntity<ApiResponse<Page<CommissionResponse>>> getMyCommissions(
            @RequestParam String agentId,
            @PageableDefault(size = 10) Pageable pageable) {
        return ResponseEntity.ok(ApiResponse.success(
                commissionService.getMyCommissions(agentId, pageable)));
    }

    @PatchMapping("/{id}/status")
    public ResponseEntity<ApiResponse<CommissionResponse>> updateStatus(
            @PathVariable Long id,
            @Valid @RequestBody CommissionStatusRequest request) {
        return ResponseEntity.ok(ApiResponse.success("Commission status updated",
                commissionService.updateStatus(id, request)));
    }
}

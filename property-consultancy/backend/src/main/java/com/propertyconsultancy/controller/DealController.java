package com.propertyconsultancy.controller;

import com.propertyconsultancy.dto.request.DealRequest;
import com.propertyconsultancy.dto.request.DealStatusRequest;
import com.propertyconsultancy.dto.response.DealResponse;
import com.propertyconsultancy.service.DealService;
import com.propertyconsultancy.util.ApiResponse;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.web.PageableDefault;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/deals")
@RequiredArgsConstructor
public class DealController {

    private final DealService dealService;

    @PostMapping
    public ResponseEntity<ApiResponse<DealResponse>> create(
            @Valid @RequestBody DealRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.success("Deal created",
                        dealService.create(request)));
    }

    @GetMapping
    public ResponseEntity<ApiResponse<Page<DealResponse>>> getAll(
            @RequestParam(required = false) String agentId,
            @PageableDefault(size = 10, sort = "createdAt") Pageable pageable) {
        return ResponseEntity.ok(ApiResponse.success(
                dealService.getAll(agentId, pageable)));
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<DealResponse>> getById(
            @PathVariable Long id) {
        return ResponseEntity.ok(ApiResponse.success(
                dealService.getById(id)));
    }

    @PatchMapping("/{id}/status")
    public ResponseEntity<ApiResponse<DealResponse>> updateStatus(
            @PathVariable Long id,
            @Valid @RequestBody DealStatusRequest request) {
        return ResponseEntity.ok(ApiResponse.success("Deal status updated",
                dealService.updateStatus(id, request)));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<Void>> delete(@PathVariable Long id) {
        dealService.delete(id);
        return ResponseEntity.ok(ApiResponse.success("Deal deleted", null));
    }
}

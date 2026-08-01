package com.propertyconsultancy.controller;

import com.propertyconsultancy.dto.request.SiteVisitRequest;
import com.propertyconsultancy.dto.request.SiteVisitStatusRequest;
import com.propertyconsultancy.dto.response.SiteVisitResponse;
import com.propertyconsultancy.service.SiteVisitService;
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
@RequestMapping("/api/visits")
@RequiredArgsConstructor
public class SiteVisitController {

    private final SiteVisitService siteVisitService;

    @PostMapping
    public ResponseEntity<ApiResponse<SiteVisitResponse>> create(
            @Valid @RequestBody SiteVisitRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.success("Visit scheduled",
                        siteVisitService.create(request)));
    }

    @GetMapping
    public ResponseEntity<ApiResponse<Page<SiteVisitResponse>>> getAll(
            @RequestParam(required = false) String agentId,
            @PageableDefault(size = 10, sort = "visitDate") Pageable pageable) {
        return ResponseEntity.ok(ApiResponse.success(
                siteVisitService.getAll(agentId, pageable)));
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<SiteVisitResponse>> getById(
            @PathVariable Long id) {
        return ResponseEntity.ok(ApiResponse.success(
                siteVisitService.getById(id)));
    }

    @GetMapping("/property/{propertyId}")
    public ResponseEntity<ApiResponse<Page<SiteVisitResponse>>> getByProperty(
            @PathVariable Long propertyId,
            @PageableDefault(size = 10) Pageable pageable) {
        return ResponseEntity.ok(ApiResponse.success(
                siteVisitService.getByProperty(propertyId, pageable)));
    }

    @GetMapping("/client/{clientId}")
    public ResponseEntity<ApiResponse<Page<SiteVisitResponse>>> getByClient(
            @PathVariable Long clientId,
            @PageableDefault(size = 10) Pageable pageable) {
        return ResponseEntity.ok(ApiResponse.success(
                siteVisitService.getByClient(clientId, pageable)));
    }

    @PutMapping("/{id}")
    public ResponseEntity<ApiResponse<SiteVisitResponse>> update(
            @PathVariable Long id,
            @Valid @RequestBody SiteVisitRequest request) {
        return ResponseEntity.ok(ApiResponse.success("Visit updated",
                siteVisitService.update(id, request)));
    }

    @PatchMapping("/{id}/status")
    public ResponseEntity<ApiResponse<SiteVisitResponse>> updateStatus(
            @PathVariable Long id,
            @Valid @RequestBody SiteVisitStatusRequest request) {
        return ResponseEntity.ok(ApiResponse.success("Status updated",
                siteVisitService.updateStatus(id, request)));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<Void>> delete(@PathVariable Long id) {
        siteVisitService.delete(id);
        return ResponseEntity.ok(ApiResponse.success("Visit deleted", null));
    }
}

package com.propertyconsultancy.controller;

import com.propertyconsultancy.dto.request.InquiryRequest;
import com.propertyconsultancy.dto.request.InquiryStatusRequest;
import com.propertyconsultancy.dto.response.InquiryResponse;
import com.propertyconsultancy.service.InquiryService;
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
@RequestMapping("/api/inquiries")
@RequiredArgsConstructor
public class InquiryController {

    private final InquiryService inquiryService;

    @PostMapping
    public ResponseEntity<ApiResponse<InquiryResponse>> create(
            @Valid @RequestBody InquiryRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.success("Inquiry created",
                        inquiryService.create(request)));
    }

    @GetMapping
    public ResponseEntity<ApiResponse<Page<InquiryResponse>>> getAll(
            @RequestParam(required = false) String agentId,
            @PageableDefault(size = 10, sort = "createdAt") Pageable pageable) {
        return ResponseEntity.ok(ApiResponse.success(
                inquiryService.getAll(agentId, pageable)));
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<InquiryResponse>> getById(
            @PathVariable Long id) {
        return ResponseEntity.ok(ApiResponse.success(
                inquiryService.getById(id)));
    }

    @GetMapping("/property/{propertyId}")
    public ResponseEntity<ApiResponse<Page<InquiryResponse>>> getByProperty(
            @PathVariable Long propertyId,
            @PageableDefault(size = 10) Pageable pageable) {
        return ResponseEntity.ok(ApiResponse.success(
                inquiryService.getByProperty(propertyId, pageable)));
    }

    @GetMapping("/client/{clientId}")
    public ResponseEntity<ApiResponse<Page<InquiryResponse>>> getByClient(
            @PathVariable Long clientId,
            @PageableDefault(size = 10) Pageable pageable) {
        return ResponseEntity.ok(ApiResponse.success(
                inquiryService.getByClient(clientId, pageable)));
    }

    @PatchMapping("/{id}/status")
    public ResponseEntity<ApiResponse<InquiryResponse>> updateStatus(
            @PathVariable Long id,
            @Valid @RequestBody InquiryStatusRequest request) {
        return ResponseEntity.ok(ApiResponse.success("Status updated",
                inquiryService.updateStatus(id, request)));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<Void>> delete(@PathVariable Long id) {
        inquiryService.delete(id);
        return ResponseEntity.ok(ApiResponse.success("Inquiry deleted", null));
    }
}

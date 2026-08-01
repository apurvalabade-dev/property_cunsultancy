package com.propertyconsultancy.controller;

import com.propertyconsultancy.dto.response.SavedPropertyResponse;
import com.propertyconsultancy.service.SavedPropertyService;
import com.propertyconsultancy.util.ApiResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.web.PageableDefault;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/saved-properties")
@RequiredArgsConstructor
public class SavedPropertyController {

    private final SavedPropertyService savedPropertyService;

    @PostMapping("/{propertyId}")
    public ResponseEntity<ApiResponse<SavedPropertyResponse>> save(
            @PathVariable Long propertyId,
            @RequestParam String customerId) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.success("Property saved",
                        savedPropertyService.save(customerId, propertyId)));
    }

    @DeleteMapping("/{propertyId}")
    public ResponseEntity<ApiResponse<Void>> unsave(
            @PathVariable Long propertyId,
            @RequestParam String customerId) {
        savedPropertyService.unsave(customerId, propertyId);
        return ResponseEntity.ok(ApiResponse.success("Property unsaved", null));
    }

    @GetMapping
    public ResponseEntity<ApiResponse<Page<SavedPropertyResponse>>> getSaved(
            @RequestParam String customerId,
            @PageableDefault(size = 10) Pageable pageable) {
        return ResponseEntity.ok(ApiResponse.success(
                savedPropertyService.getSaved(customerId, pageable)));
    }

    @GetMapping("/{propertyId}/check")
    public ResponseEntity<ApiResponse<Boolean>> isSaved(
            @PathVariable Long propertyId,
            @RequestParam String customerId) {
        return ResponseEntity.ok(ApiResponse.success(
                savedPropertyService.isSaved(customerId, propertyId)));
    }
}

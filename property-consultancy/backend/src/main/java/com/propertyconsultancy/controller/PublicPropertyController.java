package com.propertyconsultancy.controller;

import com.propertyconsultancy.dto.request.FeedbackRequest;
import com.propertyconsultancy.dto.response.FeedbackResponse;
import com.propertyconsultancy.dto.response.PropertyResponse;
import com.propertyconsultancy.entity.Property;
import com.propertyconsultancy.entity.PropertyFeedback;
import com.propertyconsultancy.enums.PropertyStatus;
import com.propertyconsultancy.enums.PropertyType;
import com.propertyconsultancy.exception.ResourceNotFoundException;
import com.propertyconsultancy.repository.PropertyFeedbackRepository;
import com.propertyconsultancy.repository.PropertyRepository;
import com.propertyconsultancy.service.PropertyService;
import com.propertyconsultancy.util.ApiResponse;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.web.PageableDefault;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.util.List;

@RestController
@RequestMapping("/api/public")
@RequiredArgsConstructor
public class PublicPropertyController {

    private final PropertyService propertyService;
    private final PropertyRepository propertyRepository;
    private final PropertyFeedbackRepository feedbackRepository;

    @GetMapping("/properties")
    public ResponseEntity<ApiResponse<Page<PropertyResponse>>> searchProperties(
            @RequestParam(required = false) String city,
            @RequestParam(required = false) PropertyType type,
            @RequestParam(required = false) BigDecimal minPrice,
            @RequestParam(required = false) BigDecimal maxPrice,
            @RequestParam(required = false) Integer bedrooms,
            @PageableDefault(size = 12) Pageable pageable) {
        return ResponseEntity.ok(ApiResponse.success(
                propertyService.getAll(city, type, PropertyStatus.AVAILABLE,
                        minPrice, maxPrice, bedrooms, null, pageable)));
    }

    @GetMapping("/properties/{id}")
    public ResponseEntity<ApiResponse<PropertyResponse>> getPropertyById(
            @PathVariable Long id) {
        return ResponseEntity.ok(ApiResponse.success(
                propertyService.getById(id)));
    }

    @GetMapping("/properties/featured")
    public ResponseEntity<ApiResponse<List<PropertyResponse>>> getFeatured() {
        Pageable pageable = Pageable.ofSize(6);
        Page<PropertyResponse> page = propertyService.getAll(
                null, null, PropertyStatus.AVAILABLE,
                null, null, null, null, pageable);
        return ResponseEntity.ok(ApiResponse.success(page.getContent()));
    }

    @PostMapping("/properties/{id}/feedback")
    public ResponseEntity<ApiResponse<FeedbackResponse>> addFeedback(
            @PathVariable Long id,
            @Valid @RequestBody FeedbackRequest request) {
        Property property = propertyRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Property not found with id: " + id));

        PropertyFeedback feedback = PropertyFeedback.builder()
                .property(property)
                .customerId(request.getCustomerId())
                .customerName(request.getCustomerName())
                .comment(request.getComment())
                .rating(request.getRating())
                .build();

        feedback = feedbackRepository.save(feedback);

        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.success("Feedback submitted",
                        toFeedbackResponse(feedback)));
    }

    @GetMapping("/properties/{id}/feedback")
    public ResponseEntity<ApiResponse<Page<FeedbackResponse>>> getFeedback(
            @PathVariable Long id,
            @PageableDefault(size = 10) Pageable pageable) {
        return ResponseEntity.ok(ApiResponse.success(
                feedbackRepository.findByPropertyId(id, pageable)
                        .map(this::toFeedbackResponse)));
    }

    private FeedbackResponse toFeedbackResponse(PropertyFeedback f) {
        return FeedbackResponse.builder()
                .id(f.getId())
                .propertyId(f.getProperty().getId())
                .customerId(f.getCustomerId())
                .customerName(f.getCustomerName())
                .comment(f.getComment())
                .rating(f.getRating())
                .createdAt(f.getCreatedAt())
                .build();
    }
}

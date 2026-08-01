package com.propertyconsultancy.service.impl;

import com.propertyconsultancy.dto.response.SavedPropertyResponse;
import com.propertyconsultancy.entity.Property;
import com.propertyconsultancy.entity.SavedProperty;
import com.propertyconsultancy.exception.ResourceNotFoundException;
import com.propertyconsultancy.repository.PropertyRepository;
import com.propertyconsultancy.repository.SavedPropertyRepository;
import com.propertyconsultancy.service.SavedPropertyService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class SavedPropertyServiceImpl implements SavedPropertyService {

    private final SavedPropertyRepository savedPropertyRepository;
    private final PropertyRepository propertyRepository;

    @Override
    @Transactional
    public SavedPropertyResponse save(String customerId, Long propertyId) {
        if (savedPropertyRepository.existsByCustomerIdAndPropertyId(customerId, propertyId)) {
            throw new RuntimeException("Property already saved");
        }
        Property property = propertyRepository.findById(propertyId)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Property not found with id: " + propertyId));

        SavedProperty saved = SavedProperty.builder()
                .customerId(customerId)
                .property(property)
                .build();

        return toResponse(savedPropertyRepository.save(saved));
    }

    @Override
    @Transactional
    public void unsave(String customerId, Long propertyId) {
        savedPropertyRepository.deleteByCustomerIdAndPropertyId(customerId, propertyId);
    }

    @Override
    public Page<SavedPropertyResponse> getSaved(String customerId, Pageable pageable) {
        return savedPropertyRepository.findByCustomerId(customerId, pageable)
                .map(this::toResponse);
    }

    @Override
    public boolean isSaved(String customerId, Long propertyId) {
        return savedPropertyRepository.existsByCustomerIdAndPropertyId(customerId, propertyId);
    }

    private SavedPropertyResponse toResponse(SavedProperty s) {
        return SavedPropertyResponse.builder()
                .id(s.getId())
                .customerId(s.getCustomerId())
                .propertyId(s.getProperty().getId())
                .propertyTitle(s.getProperty().getTitle())
                .propertyCity(s.getProperty().getCity())
                .propertyType(s.getProperty().getType().name())
                .propertyPrice(s.getProperty().getPrice().doubleValue())
                .propertyStatus(s.getProperty().getStatus().name())
                .savedAt(s.getSavedAt())
                .build();
    }
}

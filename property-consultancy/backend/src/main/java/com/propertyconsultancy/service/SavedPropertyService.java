package com.propertyconsultancy.service;

import com.propertyconsultancy.dto.response.SavedPropertyResponse;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

public interface SavedPropertyService {
    SavedPropertyResponse save(String customerId, Long propertyId);
    void unsave(String customerId, Long propertyId);
    Page<SavedPropertyResponse> getSaved(String customerId, Pageable pageable);
    boolean isSaved(String customerId, Long propertyId);
}

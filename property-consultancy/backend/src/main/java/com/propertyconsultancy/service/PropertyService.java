package com.propertyconsultancy.service;

import com.propertyconsultancy.dto.request.PropertyRequest;
import com.propertyconsultancy.dto.request.PropertyStatusRequest;
import com.propertyconsultancy.dto.response.PropertyResponse;
import com.propertyconsultancy.enums.PropertyStatus;
import com.propertyconsultancy.enums.PropertyType;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.web.multipart.MultipartFile;

import java.math.BigDecimal;
import java.util.List;

public interface PropertyService {
    PropertyResponse create(PropertyRequest request);
    PropertyResponse getById(Long id);
    Page<PropertyResponse> getAll(String city, PropertyType type,
                                   PropertyStatus status, BigDecimal minPrice,
                                   BigDecimal maxPrice, Integer bedrooms,
                                   String agentId, Pageable pageable);
    PropertyResponse update(Long id, PropertyRequest request);
    void delete(Long id);
    PropertyResponse updateStatus(Long id, PropertyStatusRequest request);
    List<PropertyResponse> uploadImages(Long id, List<MultipartFile> files);
    void deleteImage(Long propertyId, Long imageId);
}
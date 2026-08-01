package com.propertyconsultancy.service;

import com.propertyconsultancy.dto.request.InquiryRequest;
import com.propertyconsultancy.dto.request.InquiryStatusRequest;
import com.propertyconsultancy.dto.response.InquiryResponse;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

public interface InquiryService {
    InquiryResponse create(InquiryRequest request);
    InquiryResponse getById(Long id);
    Page<InquiryResponse> getAll(String agentId, Pageable pageable);
    Page<InquiryResponse> getByProperty(Long propertyId, Pageable pageable);
    Page<InquiryResponse> getByClient(Long clientId, Pageable pageable);
    InquiryResponse updateStatus(Long id, InquiryStatusRequest request);
    void delete(Long id);
}

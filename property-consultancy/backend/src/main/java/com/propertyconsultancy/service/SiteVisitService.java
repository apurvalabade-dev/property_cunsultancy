package com.propertyconsultancy.service;

import com.propertyconsultancy.dto.request.SiteVisitRequest;
import com.propertyconsultancy.dto.request.SiteVisitStatusRequest;
import com.propertyconsultancy.dto.response.SiteVisitResponse;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

public interface SiteVisitService {
    SiteVisitResponse create(SiteVisitRequest request);
    SiteVisitResponse getById(Long id);
    Page<SiteVisitResponse> getAll(String agentId, Pageable pageable);
    Page<SiteVisitResponse> getByProperty(Long propertyId, Pageable pageable);
    Page<SiteVisitResponse> getByClient(Long clientId, Pageable pageable);
    SiteVisitResponse update(Long id, SiteVisitRequest request);
    SiteVisitResponse updateStatus(Long id, SiteVisitStatusRequest request);
    void delete(Long id);
}

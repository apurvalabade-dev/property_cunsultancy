package com.propertyconsultancy.service;

import com.propertyconsultancy.dto.request.DealRequest;
import com.propertyconsultancy.dto.request.DealStatusRequest;
import com.propertyconsultancy.dto.response.DealResponse;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

public interface DealService {
    DealResponse create(DealRequest request);
    DealResponse getById(Long id);
    Page<DealResponse> getAll(String agentId, Pageable pageable);
    DealResponse updateStatus(Long id, DealStatusRequest request);
    void delete(Long id);
}

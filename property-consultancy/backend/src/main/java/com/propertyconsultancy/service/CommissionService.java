package com.propertyconsultancy.service;

import com.propertyconsultancy.dto.request.CommissionStatusRequest;
import com.propertyconsultancy.dto.response.CommissionResponse;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

public interface CommissionService {
    Page<CommissionResponse> getAll(Pageable pageable);
    Page<CommissionResponse> getMyCommissions(String agentId, Pageable pageable);
    CommissionResponse updateStatus(Long id, CommissionStatusRequest request);
}

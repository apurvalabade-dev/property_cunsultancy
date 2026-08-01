package com.propertyconsultancy.service.impl;

import com.propertyconsultancy.dto.request.CommissionStatusRequest;
import com.propertyconsultancy.dto.response.CommissionResponse;
import com.propertyconsultancy.entity.Commission;
import com.propertyconsultancy.exception.ResourceNotFoundException;
import com.propertyconsultancy.repository.CommissionRepository;
import com.propertyconsultancy.service.CommissionService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class CommissionServiceImpl implements CommissionService {

    private final CommissionRepository commissionRepository;

    @Override
    public Page<CommissionResponse> getAll(Pageable pageable) {
        return commissionRepository.findAll(pageable).map(this::toResponse);
    }

    @Override
    public Page<CommissionResponse> getMyCommissions(String agentId, Pageable pageable) {
        return commissionRepository.findByAgentId(agentId, pageable).map(this::toResponse);
    }

    @Override
    @Transactional
    public CommissionResponse updateStatus(Long id, CommissionStatusRequest request) {
        Commission commission = commissionRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Commission not found with id: " + id));
        commission.setPaidStatus(request.getPaidStatus());
        return toResponse(commissionRepository.save(commission));
    }

    private CommissionResponse toResponse(Commission c) {
        return CommissionResponse.builder()
                .id(c.getId())
                .dealId(c.getDeal().getId())
                .agentId(c.getAgentId())
                .commissionRate(c.getCommissionRate())
                .commissionAmount(c.getCommissionAmount())
                .paidStatus(c.getPaidStatus())
                .createdAt(c.getCreatedAt())
                .build();
    }
}

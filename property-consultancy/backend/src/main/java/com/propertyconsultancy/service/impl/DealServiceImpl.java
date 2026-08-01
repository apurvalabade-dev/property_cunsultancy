package com.propertyconsultancy.service.impl;

import com.propertyconsultancy.dto.request.DealRequest;
import com.propertyconsultancy.dto.request.DealStatusRequest;
import com.propertyconsultancy.dto.response.CommissionResponse;
import com.propertyconsultancy.dto.response.DealResponse;
import com.propertyconsultancy.entity.Client;
import com.propertyconsultancy.entity.Commission;
import com.propertyconsultancy.entity.Deal;
import com.propertyconsultancy.entity.Inquiry;
import com.propertyconsultancy.entity.Property;
import com.propertyconsultancy.enums.DealStatus;
import com.propertyconsultancy.exception.ResourceNotFoundException;
import com.propertyconsultancy.repository.ClientRepository;
import com.propertyconsultancy.repository.CommissionRepository;
import com.propertyconsultancy.repository.DealRepository;
import com.propertyconsultancy.repository.InquiryRepository;
import com.propertyconsultancy.repository.PropertyRepository;
import com.propertyconsultancy.service.DealService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.math.RoundingMode;

@Service
@RequiredArgsConstructor
public class DealServiceImpl implements DealService {

    private final DealRepository dealRepository;
    private final PropertyRepository propertyRepository;
    private final ClientRepository clientRepository;
    private final InquiryRepository inquiryRepository;
    private final CommissionRepository commissionRepository;

    private static final BigDecimal COMMISSION_RATE = new BigDecimal("2.00");

    @Override
    @Transactional
    public DealResponse create(DealRequest request) {
        Property property = propertyRepository.findById(request.getPropertyId())
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Property not found with id: " + request.getPropertyId()));

        Client client = clientRepository.findById(request.getClientId())
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Client not found with id: " + request.getClientId()));

        Inquiry inquiry = null;
        if (request.getInquiryId() != null) {
            inquiry = inquiryRepository.findById(request.getInquiryId())
                    .orElseThrow(() -> new ResourceNotFoundException(
                            "Inquiry not found with id: " + request.getInquiryId()));
        }

        Deal deal = Deal.builder()
                .property(property)
                .client(client)
                .agentId(request.getAgentId())
                .inquiry(inquiry)
                .finalPrice(request.getFinalPrice())
                .dealDate(request.getDealDate())
                .notes(request.getNotes())
                .build();

        deal = dealRepository.save(deal);

        // Auto-generate commission at 2%
        BigDecimal commissionAmount = request.getFinalPrice()
                .multiply(COMMISSION_RATE)
                .divide(new BigDecimal("100"), 2, RoundingMode.HALF_UP);

        Commission commission = Commission.builder()
                .deal(deal)
                .agentId(request.getAgentId())
                .commissionRate(COMMISSION_RATE)
                .commissionAmount(commissionAmount)
                .build();

        commissionRepository.save(commission);
        deal.setCommission(commission);

        return toResponse(deal);
    }

    @Override
    public DealResponse getById(Long id) {
        return toResponse(findById(id));
    }

    @Override
    public Page<DealResponse> getAll(String agentId, Pageable pageable) {
        if (agentId != null) {
            return dealRepository.findByAgentId(agentId, pageable).map(this::toResponse);
        }
        return dealRepository.findAll(pageable).map(this::toResponse);
    }

    @Override
    @Transactional
    public DealResponse updateStatus(Long id, DealStatusRequest request) {
        Deal deal = findById(id);
        deal.setStatus(request.getStatus());

        // When deal is closed update property status to SOLD
        if (request.getStatus() == DealStatus.CLOSED) {
            deal.getProperty().setStatus(
                    com.propertyconsultancy.enums.PropertyStatus.SOLD);
            propertyRepository.save(deal.getProperty());
        }

        return toResponse(dealRepository.save(deal));
    }

    @Override
    @Transactional
    public void delete(Long id) {
        dealRepository.delete(findById(id));
    }

    private Deal findById(Long id) {
        return dealRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Deal not found with id: " + id));
    }

    private DealResponse toResponse(Deal d) {
        CommissionResponse commissionResponse = null;
        if (d.getCommission() != null) {
            Commission c = d.getCommission();
            commissionResponse = CommissionResponse.builder()
                    .id(c.getId())
                    .dealId(d.getId())
                    .agentId(c.getAgentId())
                    .commissionRate(c.getCommissionRate())
                    .commissionAmount(c.getCommissionAmount())
                    .paidStatus(c.getPaidStatus())
                    .createdAt(c.getCreatedAt())
                    .build();
        }

        return DealResponse.builder()
                .id(d.getId())
                .propertyId(d.getProperty().getId())
                .propertyTitle(d.getProperty().getTitle())
                .clientId(d.getClient().getId())
                .clientName(d.getClient().getFirstName() + " " + d.getClient().getLastName())
                .agentId(d.getAgentId())
                .inquiryId(d.getInquiry() != null ? d.getInquiry().getId() : null)
                .finalPrice(d.getFinalPrice())
                .dealDate(d.getDealDate())
                .status(d.getStatus())
                .notes(d.getNotes())
                .commission(commissionResponse)
                .createdAt(d.getCreatedAt())
                .updatedAt(d.getUpdatedAt())
                .build();
    }
}

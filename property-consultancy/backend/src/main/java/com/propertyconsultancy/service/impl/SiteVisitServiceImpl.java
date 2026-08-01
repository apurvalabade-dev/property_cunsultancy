package com.propertyconsultancy.service.impl;

import com.propertyconsultancy.dto.request.SiteVisitRequest;
import com.propertyconsultancy.dto.request.SiteVisitStatusRequest;
import com.propertyconsultancy.dto.response.SiteVisitResponse;
import com.propertyconsultancy.entity.Client;
import com.propertyconsultancy.entity.Inquiry;
import com.propertyconsultancy.entity.Property;
import com.propertyconsultancy.entity.SiteVisit;
import com.propertyconsultancy.exception.ResourceNotFoundException;
import com.propertyconsultancy.repository.ClientRepository;
import com.propertyconsultancy.repository.InquiryRepository;
import com.propertyconsultancy.repository.PropertyRepository;
import com.propertyconsultancy.repository.SiteVisitRepository;
import com.propertyconsultancy.service.SiteVisitService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class SiteVisitServiceImpl implements SiteVisitService {

    private final SiteVisitRepository siteVisitRepository;
    private final PropertyRepository propertyRepository;
    private final ClientRepository clientRepository;
    private final InquiryRepository inquiryRepository;

    @Override
    @Transactional
    public SiteVisitResponse create(SiteVisitRequest request) {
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

        SiteVisit visit = SiteVisit.builder()
                .inquiry(inquiry)
                .property(property)
                .client(client)
                .agentId(request.getAgentId())
                .visitDate(request.getVisitDate())
                .visitTime(request.getVisitTime())
                .notes(request.getNotes())
                .build();

        return toResponse(siteVisitRepository.save(visit));
    }

    @Override
    public SiteVisitResponse getById(Long id) {
        return toResponse(findById(id));
    }

    @Override
    public Page<SiteVisitResponse> getAll(String agentId, Pageable pageable) {
        if (agentId != null) {
            return siteVisitRepository.findByAgentId(agentId, pageable)
                    .map(this::toResponse);
        }
        return siteVisitRepository.findAll(pageable).map(this::toResponse);
    }

    @Override
    public Page<SiteVisitResponse> getByProperty(Long propertyId, Pageable pageable) {
        return siteVisitRepository.findByPropertyId(propertyId, pageable)
                .map(this::toResponse);
    }

    @Override
    public Page<SiteVisitResponse> getByClient(Long clientId, Pageable pageable) {
        return siteVisitRepository.findByClientId(clientId, pageable)
                .map(this::toResponse);
    }

    @Override
    @Transactional
    public SiteVisitResponse update(Long id, SiteVisitRequest request) {
        SiteVisit visit = findById(id);

        Property property = propertyRepository.findById(request.getPropertyId())
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Property not found with id: " + request.getPropertyId()));

        Client client = clientRepository.findById(request.getClientId())
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Client not found with id: " + request.getClientId()));

        visit.setProperty(property);
        visit.setClient(client);
        visit.setAgentId(request.getAgentId());
        visit.setVisitDate(request.getVisitDate());
        visit.setVisitTime(request.getVisitTime());
        visit.setNotes(request.getNotes());

        return toResponse(siteVisitRepository.save(visit));
    }

    @Override
    @Transactional
    public SiteVisitResponse updateStatus(Long id, SiteVisitStatusRequest request) {
        SiteVisit visit = findById(id);
        visit.setStatus(request.getStatus());
        if (request.getNotes() != null) {
            visit.setNotes(request.getNotes());
        }
        return toResponse(siteVisitRepository.save(visit));
    }

    @Override
    @Transactional
    public void delete(Long id) {
        siteVisitRepository.delete(findById(id));
    }

    private SiteVisit findById(Long id) {
        return siteVisitRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Site visit not found with id: " + id));
    }

    private SiteVisitResponse toResponse(SiteVisit v) {
        return SiteVisitResponse.builder()
                .id(v.getId())
                .inquiryId(v.getInquiry() != null ? v.getInquiry().getId() : null)
                .propertyId(v.getProperty().getId())
                .propertyTitle(v.getProperty().getTitle())
                .propertyCity(v.getProperty().getCity())
                .clientId(v.getClient().getId())
                .clientName(v.getClient().getFirstName() + " " + v.getClient().getLastName())
                .clientPhone(v.getClient().getPhone())
                .agentId(v.getAgentId())
                .visitDate(v.getVisitDate())
                .visitTime(v.getVisitTime())
                .status(v.getStatus())
                .notes(v.getNotes())
                .createdAt(v.getCreatedAt())
                .updatedAt(v.getUpdatedAt())
                .build();
    }
}

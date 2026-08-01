package com.propertyconsultancy.service.impl;

import com.propertyconsultancy.dto.request.InquiryRequest;
import com.propertyconsultancy.dto.request.InquiryStatusRequest;
import com.propertyconsultancy.dto.response.InquiryResponse;
import com.propertyconsultancy.entity.Client;
import com.propertyconsultancy.entity.Inquiry;
import com.propertyconsultancy.entity.Property;
import com.propertyconsultancy.exception.ResourceNotFoundException;
import com.propertyconsultancy.repository.ClientRepository;
import com.propertyconsultancy.repository.InquiryRepository;
import com.propertyconsultancy.repository.PropertyRepository;
import com.propertyconsultancy.service.InquiryService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class InquiryServiceImpl implements InquiryService {

    private final InquiryRepository inquiryRepository;
    private final PropertyRepository propertyRepository;
    private final ClientRepository clientRepository;

    @Override
    @Transactional
    public InquiryResponse create(InquiryRequest request) {
        Property property = propertyRepository.findById(request.getPropertyId())
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Property not found with id: " + request.getPropertyId()));

        Client client = clientRepository.findById(request.getClientId())
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Client not found with id: " + request.getClientId()));

        Inquiry inquiry = Inquiry.builder()
                .property(property)
                .client(client)
                .agentId(request.getAgentId())
                .message(request.getMessage())
                .followUpDate(request.getFollowUpDate())
                .followUpNotes(request.getFollowUpNotes())
                .build();

        return toResponse(inquiryRepository.save(inquiry));
    }

    @Override
    public InquiryResponse getById(Long id) {
        return toResponse(findById(id));
    }

    @Override
    public Page<InquiryResponse> getAll(String agentId, Pageable pageable) {
        if (agentId != null) {
            return inquiryRepository.findByAgentId(agentId, pageable)
                    .map(this::toResponse);
        }
        return inquiryRepository.findAll(pageable).map(this::toResponse);
    }

    @Override
    public Page<InquiryResponse> getByProperty(Long propertyId, Pageable pageable) {
        return inquiryRepository.findByPropertyId(propertyId, pageable)
                .map(this::toResponse);
    }

    @Override
    public Page<InquiryResponse> getByClient(Long clientId, Pageable pageable) {
        return inquiryRepository.findByClientId(clientId, pageable)
                .map(this::toResponse);
    }

    @Override
    @Transactional
    public InquiryResponse updateStatus(Long id, InquiryStatusRequest request) {
        Inquiry inquiry = findById(id);
        inquiry.setStatus(request.getStatus());
        inquiry.setFollowUpDate(request.getFollowUpDate());
        inquiry.setFollowUpNotes(request.getFollowUpNotes());
        return toResponse(inquiryRepository.save(inquiry));
    }

    @Override
    @Transactional
    public void delete(Long id) {
        inquiryRepository.delete(findById(id));
    }

    private Inquiry findById(Long id) {
        return inquiryRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Inquiry not found with id: " + id));
    }

    private InquiryResponse toResponse(Inquiry i) {
        return InquiryResponse.builder()
                .id(i.getId())
                .propertyId(i.getProperty().getId())
                .propertyTitle(i.getProperty().getTitle())
                .propertyCity(i.getProperty().getCity())
                .clientId(i.getClient().getId())
                .clientName(i.getClient().getFirstName() + " " + i.getClient().getLastName())
                .clientPhone(i.getClient().getPhone())
                .agentId(i.getAgentId())
                .message(i.getMessage())
                .status(i.getStatus())
                .followUpDate(i.getFollowUpDate())
                .followUpNotes(i.getFollowUpNotes())
                .createdAt(i.getCreatedAt())
                .updatedAt(i.getUpdatedAt())
                .build();
    }
}

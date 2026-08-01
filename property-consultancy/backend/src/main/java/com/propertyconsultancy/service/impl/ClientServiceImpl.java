package com.propertyconsultancy.service.impl;

import com.propertyconsultancy.dto.request.ClientRequest;
import com.propertyconsultancy.dto.response.ClientResponse;
import com.propertyconsultancy.entity.Client;
import com.propertyconsultancy.enums.ClientType;
import com.propertyconsultancy.exception.ResourceNotFoundException;
import com.propertyconsultancy.repository.ClientRepository;
import com.propertyconsultancy.service.ClientService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class ClientServiceImpl implements ClientService {

    private final ClientRepository clientRepository;

    @Override
    @Transactional
    public ClientResponse create(ClientRequest request) {
        if (clientRepository.existsByEmail(request.getEmail())) {
            throw new RuntimeException("Client with email already exists: " + request.getEmail());
        }
        Client client = Client.builder()
                .firstName(request.getFirstName())
                .lastName(request.getLastName())
                .email(request.getEmail())
                .phone(request.getPhone())
                .address(request.getAddress())
                .clientType(request.getClientType())
                .preferredCity(request.getPreferredCity())
                .preferredPropertyType(request.getPreferredPropertyType())
                .budgetMin(request.getBudgetMin())
                .budgetMax(request.getBudgetMax())
                .notes(request.getNotes())
                .agentId(request.getAgentId())
                .build();
        return toResponse(clientRepository.save(client));
    }

    @Override
    public ClientResponse getById(Long id) {
        return toResponse(findById(id));
    }

    @Override
    public Page<ClientResponse> getAll(String agentId, ClientType clientType, Pageable pageable) {
        if (agentId != null && clientType != null) {
            return clientRepository.findByAgentIdAndClientType(agentId, clientType, pageable)
                    .map(this::toResponse);
        } else if (agentId != null) {
            return clientRepository.findByAgentId(agentId, pageable)
                    .map(this::toResponse);
        } else if (clientType != null) {
            return clientRepository.findByClientType(clientType, pageable)
                    .map(this::toResponse);
        }
        return clientRepository.findAll(pageable).map(this::toResponse);
    }

    @Override
    @Transactional
    public ClientResponse update(Long id, ClientRequest request) {
        Client client = findById(id);
        client.setFirstName(request.getFirstName());
        client.setLastName(request.getLastName());
        client.setEmail(request.getEmail());
        client.setPhone(request.getPhone());
        client.setAddress(request.getAddress());
        client.setClientType(request.getClientType());
        client.setPreferredCity(request.getPreferredCity());
        client.setPreferredPropertyType(request.getPreferredPropertyType());
        client.setBudgetMin(request.getBudgetMin());
        client.setBudgetMax(request.getBudgetMax());
        client.setNotes(request.getNotes());
        client.setAgentId(request.getAgentId());
        return toResponse(clientRepository.save(client));
    }

    @Override
    @Transactional
    public void delete(Long id) {
        clientRepository.delete(findById(id));
    }

    private Client findById(Long id) {
        return clientRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Client not found with id: " + id));
    }

    private ClientResponse toResponse(Client c) {
        return ClientResponse.builder()
                .id(c.getId())
                .firstName(c.getFirstName())
                .lastName(c.getLastName())
                .email(c.getEmail())
                .phone(c.getPhone())
                .address(c.getAddress())
                .clientType(c.getClientType())
                .preferredCity(c.getPreferredCity())
                .preferredPropertyType(c.getPreferredPropertyType())
                .budgetMin(c.getBudgetMin())
                .budgetMax(c.getBudgetMax())
                .notes(c.getNotes())
                .agentId(c.getAgentId())
                .createdAt(c.getCreatedAt())
                .updatedAt(c.getUpdatedAt())
                .build();
    }
}

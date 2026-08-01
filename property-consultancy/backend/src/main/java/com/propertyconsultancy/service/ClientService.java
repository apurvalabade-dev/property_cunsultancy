package com.propertyconsultancy.service;

import com.propertyconsultancy.dto.request.ClientRequest;
import com.propertyconsultancy.dto.response.ClientResponse;
import com.propertyconsultancy.enums.ClientType;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

public interface ClientService {
    ClientResponse create(ClientRequest request);
    ClientResponse getById(Long id);
    Page<ClientResponse> getAll(String agentId, ClientType clientType, Pageable pageable);
    ClientResponse update(Long id, ClientRequest request);
    void delete(Long id);
}

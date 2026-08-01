package com.propertyconsultancy.repository;

import com.propertyconsultancy.entity.Client;
import com.propertyconsultancy.enums.ClientType;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface ClientRepository extends JpaRepository<Client, Long> {
    Page<Client> findByAgentId(String agentId, Pageable pageable);
    Page<Client> findByClientType(ClientType clientType, Pageable pageable);
    Page<Client> findByAgentIdAndClientType(String agentId, ClientType clientType, Pageable pageable);
    boolean existsByEmail(String email);
    long countByAgentId(String agentId);
    long countByClientType(ClientType clientType);
}

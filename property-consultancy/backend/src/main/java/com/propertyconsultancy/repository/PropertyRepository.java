package com.propertyconsultancy.repository;

import com.propertyconsultancy.entity.Property;
import com.propertyconsultancy.enums.PropertyStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface PropertyRepository extends
        JpaRepository<Property, Long>,
        JpaSpecificationExecutor<Property> {

    List<Property> findByAgentId(String agentId);
    long countByStatus(PropertyStatus status);
    long countByAgentId(String agentId);
}
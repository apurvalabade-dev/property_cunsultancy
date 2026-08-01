package com.propertyconsultancy.repository;

import com.propertyconsultancy.entity.SavedProperty;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface SavedPropertyRepository extends JpaRepository<SavedProperty, Long> {
    Page<SavedProperty> findByCustomerId(String customerId, Pageable pageable);
    Optional<SavedProperty> findByCustomerIdAndPropertyId(String customerId, Long propertyId);
    boolean existsByCustomerIdAndPropertyId(String customerId, Long propertyId);
    void deleteByCustomerIdAndPropertyId(String customerId, Long propertyId);
    long countByCustomerId(String customerId);
}

package com.propertyconsultancy.repository;

import com.propertyconsultancy.entity.PropertyFeedback;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

@Repository
public interface PropertyFeedbackRepository extends JpaRepository<PropertyFeedback, Long> {
    Page<PropertyFeedback> findByPropertyId(Long propertyId, Pageable pageable);

    @Query("SELECT AVG(f.rating) FROM PropertyFeedback f WHERE f.property.id = :propertyId")
    Double averageRatingByPropertyId(Long propertyId);
}

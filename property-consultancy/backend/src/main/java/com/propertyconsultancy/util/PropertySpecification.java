package com.propertyconsultancy.util;

import com.propertyconsultancy.entity.Property;
import com.propertyconsultancy.enums.PropertyStatus;
import com.propertyconsultancy.enums.PropertyType;
import org.springframework.data.jpa.domain.Specification;

import java.math.BigDecimal;

public class PropertySpecification {

    public static Specification<Property> hasCity(String city) {
        return (root, query, cb) -> city == null ? null :
                cb.like(cb.lower(root.get("city")),
                        "%" + city.toLowerCase() + "%");
    }

    public static Specification<Property> hasType(PropertyType type) {
        return (root, query, cb) -> type == null ? null :
                cb.equal(root.get("type"), type);
    }

    public static Specification<Property> hasStatus(PropertyStatus status) {
        return (root, query, cb) -> status == null ? null :
                cb.equal(root.get("status"), status);
    }

    public static Specification<Property> minPrice(BigDecimal min) {
        return (root, query, cb) -> min == null ? null :
                cb.greaterThanOrEqualTo(root.get("price"), min);
    }

    public static Specification<Property> maxPrice(BigDecimal max) {
        return (root, query, cb) -> max == null ? null :
                cb.lessThanOrEqualTo(root.get("price"), max);
    }

    public static Specification<Property> hasBedrooms(Integer bedrooms) {
        return (root, query, cb) -> bedrooms == null ? null :
                cb.equal(root.get("bedrooms"), bedrooms);
    }

    public static Specification<Property> hasAgentId(String agentId) {
        return (root, query, cb) -> agentId == null ? null :
                cb.equal(root.get("agentId"), agentId);
    }
}
package com.propertyconsultancy.service.impl;

import com.propertyconsultancy.dto.request.PropertyRequest;
import com.propertyconsultancy.dto.request.PropertyStatusRequest;
import com.propertyconsultancy.dto.response.PropertyImageResponse;
import com.propertyconsultancy.dto.response.PropertyResponse;
import com.propertyconsultancy.entity.Property;
import com.propertyconsultancy.entity.PropertyImage;
import com.propertyconsultancy.enums.PropertyStatus;
import com.propertyconsultancy.enums.PropertyType;
import com.propertyconsultancy.exception.ResourceNotFoundException;
import com.propertyconsultancy.repository.PropertyImageRepository;
import com.propertyconsultancy.repository.PropertyRepository;
import com.propertyconsultancy.service.PropertyService;
import com.propertyconsultancy.util.PropertySpecification;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.math.BigDecimal;
import java.nio.file.*;
import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class PropertyServiceImpl implements PropertyService {

    private final PropertyRepository propertyRepository;
    private final PropertyImageRepository propertyImageRepository;

    @Value("${app.upload.dir}")
    private String uploadDir;

    @Override
    @Transactional
    public PropertyResponse create(PropertyRequest request) {
        Property property = Property.builder()
                .title(request.getTitle())
                .description(request.getDescription())
                .type(request.getType())
                .price(request.getPrice())
                .city(request.getCity())
                .locality(request.getLocality())
                .areaSqft(request.getAreaSqft())
                .bedrooms(request.getBedrooms())
                .bathrooms(request.getBathrooms())
                .status(request.getStatus())
                .agentId(request.getAgentId())
                .build();
        return toResponse(propertyRepository.save(property));
    }

    @Override
    public PropertyResponse getById(Long id) {
        return toResponse(findById(id));
    }

    @Override
    public Page<PropertyResponse> getAll(String city, PropertyType type,
                                          PropertyStatus status, BigDecimal minPrice,
                                          BigDecimal maxPrice, Integer bedrooms,
                                          String agentId, Pageable pageable) {
        Specification<Property> spec = Specification
                .where(PropertySpecification.hasCity(city))
                .and(PropertySpecification.hasType(type))
                .and(PropertySpecification.hasStatus(status))
                .and(PropertySpecification.minPrice(minPrice))
                .and(PropertySpecification.maxPrice(maxPrice))
                .and(PropertySpecification.hasBedrooms(bedrooms))
                .and(PropertySpecification.hasAgentId(agentId));

        return propertyRepository.findAll(spec, pageable).map(this::toResponse);
    }

    @Override
    @Transactional
    public PropertyResponse update(Long id, PropertyRequest request) {
        Property property = findById(id);
        property.setTitle(request.getTitle());
        property.setDescription(request.getDescription());
        property.setType(request.getType());
        property.setPrice(request.getPrice());
        property.setCity(request.getCity());
        property.setLocality(request.getLocality());
        property.setAreaSqft(request.getAreaSqft());
        property.setBedrooms(request.getBedrooms());
        property.setBathrooms(request.getBathrooms());
        property.setStatus(request.getStatus());
        property.setAgentId(request.getAgentId());
        return toResponse(propertyRepository.save(property));
    }

    @Override
    @Transactional
    public void delete(Long id) {
        Property property = findById(id);
        propertyRepository.delete(property);
    }

    @Override
    @Transactional
    public PropertyResponse updateStatus(Long id, PropertyStatusRequest request) {
        Property property = findById(id);
        property.setStatus(request.getStatus());
        return toResponse(propertyRepository.save(property));
    }

    @Override
    @Transactional
    public List<PropertyResponse> uploadImages(Long id, List<MultipartFile> files) {
        Property property = findById(id);

        files.forEach(file -> {
            String filename = UUID.randomUUID() + "_" + file.getOriginalFilename();
            Path uploadPath = Paths.get(uploadDir);
            try {
                Files.createDirectories(uploadPath);
                Files.copy(file.getInputStream(),
                        uploadPath.resolve(filename),
                        StandardCopyOption.REPLACE_EXISTING);
            } catch (IOException e) {
                throw new RuntimeException("Failed to store file: " + filename, e);
            }
            boolean isPrimary = property.getImages().isEmpty();
            PropertyImage image = PropertyImage.builder()
                    .property(property)
                    .imageUrl("/uploads/properties/" + filename)
                    .isPrimary(isPrimary)
                    .build();
            property.getImages().add(image);
        });

        return List.of(toResponse(propertyRepository.save(property)));
    }

    @Override
    @Transactional
    public void deleteImage(Long propertyId, Long imageId) {
        PropertyImage image = propertyImageRepository
                .findByIdAndPropertyId(imageId, propertyId)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Image not found with id: " + imageId));
        propertyImageRepository.delete(image);
    }

    private Property findById(Long id) {
        return propertyRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Property not found with id: " + id));
    }

    private PropertyResponse toResponse(Property p) {
        List<PropertyImageResponse> images = p.getImages().stream()
                .map(img -> PropertyImageResponse.builder()
                        .id(img.getId())
                        .imageUrl(img.getImageUrl())
                        .isPrimary(img.getIsPrimary())
                        .uploadedAt(img.getUploadedAt())
                        .build())
                .toList();

        return PropertyResponse.builder()
                .id(p.getId())
                .title(p.getTitle())
                .description(p.getDescription())
                .type(p.getType())
                .price(p.getPrice())
                .city(p.getCity())
                .locality(p.getLocality())
                .areaSqft(p.getAreaSqft())
                .bedrooms(p.getBedrooms())
                .bathrooms(p.getBathrooms())
                .status(p.getStatus())
                .agentId(p.getAgentId())
                .images(images)
                .createdAt(p.getCreatedAt())
                .updatedAt(p.getUpdatedAt())
                .build();
    }
}
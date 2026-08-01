package com.propertyconsultancy.dto.response;

import lombok.Builder;
import lombok.Data;

import java.time.LocalDateTime;

@Data
@Builder
public class PropertyImageResponse {
    private Long id;
    private String imageUrl;
    private Boolean isPrimary;
    private LocalDateTime uploadedAt;
}
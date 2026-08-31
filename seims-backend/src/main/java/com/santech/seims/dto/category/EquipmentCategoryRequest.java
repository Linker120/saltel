package com.santech.seims.dto.category;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class EquipmentCategoryRequest {

    @NotBlank(message = "Name is required")
    private String name;

    private String description;
}

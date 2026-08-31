package com.santech.seims.mapper;

import com.santech.seims.dto.category.EquipmentCategoryRequest;
import com.santech.seims.dto.category.EquipmentCategoryResponse;
import com.santech.seims.entity.EquipmentCategory;
import org.springframework.stereotype.Component;

@Component
public class EquipmentCategoryMapper {

    public EquipmentCategoryResponse toResponse(EquipmentCategory category) {
        EquipmentCategoryResponse response = new EquipmentCategoryResponse();
        response.setId(category.getId());
        response.setName(category.getName());
        response.setDescription(category.getDescription());
        return response;
    }

    public EquipmentCategory toEntity(EquipmentCategoryRequest request) {
        EquipmentCategory category = new EquipmentCategory();
        category.setName(request.getName());
        category.setDescription(request.getDescription());
        return category;
    }
}

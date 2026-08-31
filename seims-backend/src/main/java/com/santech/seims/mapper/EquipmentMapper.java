package com.santech.seims.mapper;

import com.santech.seims.dto.equipment.EquipmentRequest;
import com.santech.seims.dto.equipment.EquipmentResponse;
import com.santech.seims.entity.Equipment;
import com.santech.seims.entity.EquipmentCategory;
import com.santech.seims.entity.Location;
import org.springframework.stereotype.Component;

@Component
public class EquipmentMapper {

    public EquipmentResponse toResponse(Equipment equipment) {
        EquipmentResponse response = new EquipmentResponse();
        response.setId(equipment.getId());
        response.setName(equipment.getName());
        response.setSerialNumber(equipment.getSerialNumber());
        response.setStatus(equipment.getStatus());

        if (equipment.getCategory() != null) {
            response.setCategoryId(equipment.getCategory().getId());
            response.setCategoryName(equipment.getCategory().getName());
        }
        if (equipment.getLocation() != null) {
            response.setLocationId(equipment.getLocation().getId());
            response.setLocationName(equipment.getLocation().getName());
        }
        return response;
    }

    public Equipment toEntity(EquipmentRequest request) {
        Equipment equipment = new Equipment();
        equipment.setName(request.getName());
        equipment.setSerialNumber(request.getSerialNumber());
        if (request.getStatus() != null) {
            equipment.setStatus(request.getStatus());
        }
        if (request.getCategoryId() != null) {
            EquipmentCategory category = new EquipmentCategory();
            category.setId(request.getCategoryId());
            equipment.setCategory(category);
        }
        if (request.getLocationId() != null) {
            Location location = new Location();
            location.setId(request.getLocationId());
            equipment.setLocation(location);
        }
        return equipment;
    }
}

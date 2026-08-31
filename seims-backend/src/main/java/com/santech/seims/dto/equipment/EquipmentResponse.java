package com.santech.seims.dto.equipment;

import com.santech.seims.entity.Equipment.EquipmentStatus;
import lombok.Data;

@Data
public class EquipmentResponse {

    private Long id;
    private String name;
    private String serialNumber;
    private EquipmentStatus status;
    private Long categoryId;
    private String categoryName;
    private Long locationId;
    private String locationName;
}

package com.santech.seims.dto.equipment;

import com.santech.seims.entity.Equipment.EquipmentStatus;
import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class EquipmentRequest {

    @NotBlank(message = "Name is required")
    private String name;

    private String serialNumber;

    private EquipmentStatus status;

    private Long categoryId;

    private Long locationId;
}

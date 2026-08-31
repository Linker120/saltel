package com.santech.seims.dto.sensor;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
public class SensorRequest {

    @NotBlank(message = "Name is required")
    private String name;

    private String unit;

    @NotNull(message = "Device ID is required")
    private Long deviceId;
}

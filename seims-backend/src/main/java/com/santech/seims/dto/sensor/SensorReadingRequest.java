package com.santech.seims.dto.sensor;

import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
public class SensorReadingRequest {

    @NotNull(message = "Value is required")
    private Double value;

    @NotNull(message = "Sensor ID is required")
    private Long sensorId;

    @NotNull(message = "Device ID is required")
    private Long deviceId;
}

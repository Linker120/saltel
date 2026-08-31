package com.santech.seims.dto.sensor;

import lombok.Data;

import java.time.LocalDateTime;

@Data
public class SensorReadingResponse {

    private Long id;
    private Double value;
    private LocalDateTime recordedAt;
    private Long sensorId;
    private String sensorName;
    private Long deviceId;
    private String deviceCode;
}

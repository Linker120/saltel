package com.santech.seims.dto.sensor;

import lombok.Data;

@Data
public class SensorResponse {

    private Long id;
    private String name;
    private String unit;
    private Long deviceId;
    private String deviceCode;
    private String deviceStatus;
    private String deviceType;
}

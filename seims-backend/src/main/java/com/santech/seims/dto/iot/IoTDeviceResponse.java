package com.santech.seims.dto.iot;

import com.santech.seims.entity.IoTDevice.DeviceStatus;
import lombok.Data;

@Data
public class IoTDeviceResponse {

    private Long id;
    private String deviceCode;
    private String type;
    private DeviceStatus status;
    private Long equipmentId;
    private String equipmentName;
}

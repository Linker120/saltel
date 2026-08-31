package com.santech.seims.dto.iot;

import com.santech.seims.entity.IoTDevice.DeviceStatus;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
public class IoTDeviceRequest {

    @NotBlank(message = "Device code is required")
    private String deviceCode;

    @NotBlank(message = "Type is required")
    private String type;

    private DeviceStatus status;

    @NotNull(message = "Equipment ID is required")
    private Long equipmentId;
}

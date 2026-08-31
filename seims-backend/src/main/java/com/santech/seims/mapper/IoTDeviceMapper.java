package com.santech.seims.mapper;

import com.santech.seims.dto.iot.IoTDeviceRequest;
import com.santech.seims.dto.iot.IoTDeviceResponse;
import com.santech.seims.entity.Equipment;
import com.santech.seims.entity.IoTDevice;
import org.springframework.stereotype.Component;

@Component
public class IoTDeviceMapper {

    public IoTDeviceResponse toResponse(IoTDevice device) {
        IoTDeviceResponse response = new IoTDeviceResponse();
        response.setId(device.getId());
        response.setDeviceCode(device.getDeviceCode());
        response.setType(device.getType());
        response.setStatus(device.getStatus());

        if (device.getEquipment() != null) {
            response.setEquipmentId(device.getEquipment().getId());
            response.setEquipmentName(device.getEquipment().getName());
        }
        return response;
    }

    public IoTDevice toEntity(IoTDeviceRequest request) {
        IoTDevice device = new IoTDevice();
        device.setDeviceCode(request.getDeviceCode());
        device.setType(request.getType());
        if (request.getStatus() != null) {
            device.setStatus(request.getStatus());
        }
        if (request.getEquipmentId() != null) {
            Equipment equipment = new Equipment();
            equipment.setId(request.getEquipmentId());
            device.setEquipment(equipment);
        }
        return device;
    }
}

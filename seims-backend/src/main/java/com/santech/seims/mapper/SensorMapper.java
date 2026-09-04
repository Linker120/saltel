package com.santech.seims.mapper;

import com.santech.seims.dto.sensor.SensorRequest;
import com.santech.seims.dto.sensor.SensorResponse;
import com.santech.seims.entity.IoTDevice;
import com.santech.seims.entity.Sensor;
import org.springframework.stereotype.Component;

@Component
public class SensorMapper {

    public SensorResponse toResponse(Sensor sensor) {
        SensorResponse response = new SensorResponse();
        response.setId(sensor.getId());
        response.setName(sensor.getName());
        response.setUnit(sensor.getUnit());

        if (sensor.getDevice() != null) {
            response.setDeviceId(sensor.getDevice().getId());
            response.setDeviceCode(sensor.getDevice().getDeviceCode());
            if (sensor.getDevice().getStatus() != null) {
                response.setDeviceStatus(sensor.getDevice().getStatus().name());
            }
            response.setDeviceType(sensor.getDevice().getType());
        }
        return response;
    }

    public Sensor toEntity(SensorRequest request) {
        Sensor sensor = new Sensor();
        sensor.setName(request.getName());
        sensor.setUnit(request.getUnit());

        if (request.getDeviceId() != null) {
            IoTDevice device = new IoTDevice();
            device.setId(request.getDeviceId());
            sensor.setDevice(device);
        }
        return sensor;
    }
}

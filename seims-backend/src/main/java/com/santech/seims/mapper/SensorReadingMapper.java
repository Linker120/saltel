package com.santech.seims.mapper;

import com.santech.seims.dto.sensor.SensorReadingRequest;
import com.santech.seims.dto.sensor.SensorReadingResponse;
import com.santech.seims.entity.IoTDevice;
import com.santech.seims.entity.Sensor;
import com.santech.seims.entity.SensorReading;
import org.springframework.stereotype.Component;

@Component
public class SensorReadingMapper {

    public SensorReadingResponse toResponse(SensorReading reading) {
        SensorReadingResponse response = new SensorReadingResponse();
        response.setId(reading.getId());
        response.setValue(reading.getValue());
        response.setRecordedAt(reading.getRecordedAt());

        if (reading.getSensor() != null) {
            response.setSensorId(reading.getSensor().getId());
            response.setSensorName(reading.getSensor().getName());
        }
        if (reading.getDevice() != null) {
            response.setDeviceId(reading.getDevice().getId());
            response.setDeviceCode(reading.getDevice().getDeviceCode());
        }
        return response;
    }

    public SensorReading toEntity(SensorReadingRequest request) {
        SensorReading reading = new SensorReading();
        reading.setValue(request.getValue());

        if (request.getSensorId() != null) {
            Sensor sensor = new Sensor();
            sensor.setId(request.getSensorId());
            reading.setSensor(sensor);
        }
        if (request.getDeviceId() != null) {
            IoTDevice device = new IoTDevice();
            device.setId(request.getDeviceId());
            reading.setDevice(device);
        }
        return reading;
    }
}

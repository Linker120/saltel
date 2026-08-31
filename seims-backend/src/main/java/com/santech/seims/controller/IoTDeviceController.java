package com.santech.seims.controller;

import com.santech.seims.dto.iot.IoTDeviceRequest;
import com.santech.seims.dto.iot.IoTDeviceResponse;
import com.santech.seims.dto.sensor.SensorReadingResponse;
import com.santech.seims.mapper.IoTDeviceMapper;
import com.santech.seims.mapper.SensorReadingMapper;
import com.santech.seims.service.IoTDeviceService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/iot-devices")
@RequiredArgsConstructor
public class IoTDeviceController {

    private final IoTDeviceService service;
    private final IoTDeviceMapper mapper;
    private final SensorReadingMapper readingMapper;

    @GetMapping
    public List<IoTDeviceResponse> getAll() {
        return service.findAll().stream().map(mapper::toResponse).toList();
    }

    @GetMapping("/{id}")
    public IoTDeviceResponse getById(@PathVariable Long id) {
        return mapper.toResponse(service.findById(id));
    }

    @PostMapping
    public ResponseEntity<IoTDeviceResponse> create(@Valid @RequestBody IoTDeviceRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(mapper.toResponse(service.save(mapper.toEntity(request))));
    }

    @PutMapping("/{id}")
    public IoTDeviceResponse update(@PathVariable Long id, @Valid @RequestBody IoTDeviceRequest request) {
        return mapper.toResponse(service.update(id, mapper.toEntity(request)));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        service.delete(id);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/{id}/readings")
    public List<SensorReadingResponse> getReadings(@PathVariable Long id) {
        return service.getReadingsByDevice(id).stream().map(readingMapper::toResponse).toList();
    }
}

package com.santech.seims.controller;

import com.santech.seims.dto.sensor.SensorReadingRequest;
import com.santech.seims.dto.sensor.SensorReadingResponse;
import com.santech.seims.dto.sensor.SensorRequest;
import com.santech.seims.dto.sensor.SensorResponse;
import com.santech.seims.mapper.SensorMapper;
import com.santech.seims.mapper.SensorReadingMapper;
import com.santech.seims.service.SensorService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/sensors")
@RequiredArgsConstructor
public class SensorController {

    private final SensorService service;
    private final SensorMapper sensorMapper;
    private final SensorReadingMapper readingMapper;

    @GetMapping
    public List<SensorResponse> getAll() {
        return service.findAll().stream().map(sensorMapper::toResponse).toList();
    }

    @GetMapping("/{id}")
    public SensorResponse getById(@PathVariable Long id) {
        return sensorMapper.toResponse(service.findById(id));
    }

    @PostMapping
    public ResponseEntity<SensorResponse> create(@Valid @RequestBody SensorRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(sensorMapper.toResponse(service.save(sensorMapper.toEntity(request))));
    }

    @PutMapping("/{id}")
    public SensorResponse update(@PathVariable Long id, @Valid @RequestBody SensorRequest request) {
        return sensorMapper.toResponse(service.update(id, sensorMapper.toEntity(request)));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        service.delete(id);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/device/{deviceId}")
    public List<SensorResponse> getByDevice(@PathVariable Long deviceId) {
        return service.findByDevice(deviceId).stream().map(sensorMapper::toResponse).toList();
    }

    @GetMapping("/{id}/readings")
    public List<SensorReadingResponse> getReadings(@PathVariable Long id) {
        return service.findReadingsBySensor(id).stream().map(readingMapper::toResponse).toList();
    }

    @PostMapping("/{id}/readings")
    public ResponseEntity<SensorReadingResponse> addReading(
            @PathVariable Long id,
            @Valid @RequestBody SensorReadingRequest request) {
        request.setSensorId(id);
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(readingMapper.toResponse(service.saveReading(readingMapper.toEntity(request))));
    }
}

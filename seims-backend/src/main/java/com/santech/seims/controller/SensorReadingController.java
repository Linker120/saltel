package com.santech.seims.controller;

import com.santech.seims.dto.sensor.SensorReadingRequest;
import com.santech.seims.dto.sensor.SensorReadingResponse;
import com.santech.seims.entity.SensorReading;
import com.santech.seims.exception.ResourceNotFoundException;
import com.santech.seims.mapper.SensorReadingMapper;
import com.santech.seims.repository.SensorReadingRepository;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/sensor-readings")
@RequiredArgsConstructor
public class SensorReadingController {

    private final SensorReadingRepository repository;
    private final SensorReadingMapper mapper;

    @GetMapping
    public List<SensorReadingResponse> getAll() {
        return repository.findAll().stream().map(mapper::toResponse).toList();
    }

    @GetMapping("/{id}")
    public SensorReadingResponse getById(@PathVariable Long id) {
        SensorReading reading = repository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Sensor reading not found with id: " + id));
        return mapper.toResponse(reading);
    }

    @PostMapping
    public ResponseEntity<SensorReadingResponse> create(@Valid @RequestBody SensorReadingRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(mapper.toResponse(repository.save(mapper.toEntity(request))));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        repository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Sensor reading not found with id: " + id));
        repository.deleteById(id);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/device/{deviceId}")
    public List<SensorReadingResponse> getByDevice(@PathVariable Long deviceId) {
        return repository.findByDeviceId(deviceId).stream().map(mapper::toResponse).toList();
    }
}

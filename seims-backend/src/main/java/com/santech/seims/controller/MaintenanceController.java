package com.santech.seims.controller;

import com.santech.seims.dto.maintenance.MaintenanceRequest;
import com.santech.seims.dto.maintenance.MaintenanceResponse;
import com.santech.seims.mapper.MaintenanceMapper;
import com.santech.seims.service.MaintenanceService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/maintenance")
@RequiredArgsConstructor
public class MaintenanceController {

    private final MaintenanceService service;
    private final MaintenanceMapper mapper;

    @GetMapping
    public List<MaintenanceResponse> getAll() {
        return service.findAll().stream().map(mapper::toResponse).toList();
    }

    @GetMapping("/{id}")
    public MaintenanceResponse getById(@PathVariable Long id) {
        return mapper.toResponse(service.findById(id));
    }

    @PostMapping
    public ResponseEntity<MaintenanceResponse> create(@Valid @RequestBody MaintenanceRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(mapper.toResponse(service.save(mapper.toEntity(request))));
    }

    @PutMapping("/{id}")
    public MaintenanceResponse update(@PathVariable Long id, @Valid @RequestBody MaintenanceRequest request) {
        return mapper.toResponse(service.update(id, mapper.toEntity(request)));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        service.delete(id);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/equipment/{equipmentId}")
    public List<MaintenanceResponse> getByEquipment(@PathVariable Long equipmentId) {
        return service.findByEquipment(equipmentId).stream().map(mapper::toResponse).toList();
    }
}

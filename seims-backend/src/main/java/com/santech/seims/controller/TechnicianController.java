package com.santech.seims.controller;

import com.santech.seims.dto.maintenance.MaintenanceResponse;
import com.santech.seims.dto.technician.TechnicianRequest;
import com.santech.seims.dto.technician.TechnicianResponse;
import com.santech.seims.mapper.MaintenanceMapper;
import com.santech.seims.mapper.TechnicianMapper;
import com.santech.seims.service.TechnicianService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/technicians")
@RequiredArgsConstructor
public class TechnicianController {

    private final TechnicianService service;
    private final TechnicianMapper mapper;
    private final MaintenanceMapper maintenanceMapper;

    @GetMapping
    public List<TechnicianResponse> getAll() {
        return service.findAll().stream().map(mapper::toResponse).toList();
    }

    @GetMapping("/{id}")
    public TechnicianResponse getById(@PathVariable Long id) {
        return mapper.toResponse(service.findById(id));
    }

    @PostMapping
    public ResponseEntity<TechnicianResponse> create(@Valid @RequestBody TechnicianRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(mapper.toResponse(service.save(mapper.toEntity(request))));
    }

    @PutMapping("/{id}")
    public TechnicianResponse update(@PathVariable Long id, @Valid @RequestBody TechnicianRequest request) {
        return mapper.toResponse(service.update(id, mapper.toEntity(request)));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        service.delete(id);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/{id}/maintenance")
    public List<MaintenanceResponse> getMaintenance(@PathVariable Long id) {
        return service.findMaintenanceByTechnician(id).stream()
                .map(maintenanceMapper::toResponse).toList();
    }
}

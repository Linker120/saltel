package com.santech.seims.controller;

import com.santech.seims.dto.alert.AlertRequest;
import com.santech.seims.dto.alert.AlertResponse;
import com.santech.seims.mapper.AlertMapper;
import com.santech.seims.service.AlertService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/alerts")
@RequiredArgsConstructor
public class AlertController {

    private final AlertService service;
    private final AlertMapper mapper;

    @GetMapping
    public List<AlertResponse> getAll() {
        return service.findAll().stream().map(mapper::toResponse).toList();
    }

    @GetMapping("/{id}")
    public AlertResponse getById(@PathVariable Long id) {
        return mapper.toResponse(service.findById(id));
    }

    @PostMapping
    public ResponseEntity<AlertResponse> create(@Valid @RequestBody AlertRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(mapper.toResponse(service.save(mapper.toEntity(request))));
    }

    @PutMapping("/{id}")
    public AlertResponse update(@PathVariable Long id, @Valid @RequestBody AlertRequest request) {
        return mapper.toResponse(service.update(id, mapper.toEntity(request)));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        service.delete(id);
        return ResponseEntity.noContent().build();
    }

    @PatchMapping("/{id}/acknowledge")
    public AlertResponse acknowledge(@PathVariable Long id) {
        return mapper.toResponse(service.acknowledge(id));
    }

    @GetMapping("/equipment/{equipmentId}")
    public List<AlertResponse> getByEquipment(@PathVariable Long equipmentId) {
        return service.findByEquipment(equipmentId).stream().map(mapper::toResponse).toList();
    }
}

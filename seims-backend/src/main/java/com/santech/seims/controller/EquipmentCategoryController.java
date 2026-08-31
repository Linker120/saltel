package com.santech.seims.controller;

import com.santech.seims.dto.category.EquipmentCategoryRequest;
import com.santech.seims.dto.category.EquipmentCategoryResponse;
import com.santech.seims.mapper.EquipmentCategoryMapper;
import com.santech.seims.service.EquipmentCategoryService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/equipment-categories")
@RequiredArgsConstructor
public class EquipmentCategoryController {

    private final EquipmentCategoryService service;
    private final EquipmentCategoryMapper mapper;

    @GetMapping
    public List<EquipmentCategoryResponse> getAll() {
        return service.findAll().stream().map(mapper::toResponse).toList();
    }

    @GetMapping("/{id}")
    public EquipmentCategoryResponse getById(@PathVariable Long id) {
        return mapper.toResponse(service.findById(id));
    }

    @PostMapping
    public ResponseEntity<EquipmentCategoryResponse> create(@Valid @RequestBody EquipmentCategoryRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(mapper.toResponse(service.save(mapper.toEntity(request))));
    }

    @PutMapping("/{id}")
    public EquipmentCategoryResponse update(@PathVariable Long id, @Valid @RequestBody EquipmentCategoryRequest request) {
        return mapper.toResponse(service.update(id, mapper.toEntity(request)));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        service.delete(id);
        return ResponseEntity.noContent().build();
    }
}

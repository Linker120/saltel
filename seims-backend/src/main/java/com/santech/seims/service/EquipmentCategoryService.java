package com.santech.seims.service;

import com.santech.seims.entity.EquipmentCategory;
import com.santech.seims.exception.ResourceNotFoundException;
import com.santech.seims.repository.EquipmentCategoryRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class EquipmentCategoryService {

    private final EquipmentCategoryRepository repository;

    public List<EquipmentCategory> findAll() { return repository.findAll(); }

    public EquipmentCategory findById(Long id) {
        return repository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Equipment category not found with id: " + id));
    }

    public EquipmentCategory save(EquipmentCategory category) { return repository.save(category); }

    public EquipmentCategory update(Long id, EquipmentCategory updated) {
        EquipmentCategory existing = findById(id);
        existing.setName(updated.getName());
        existing.setDescription(updated.getDescription());
        return repository.save(existing);
    }

    public void delete(Long id) {
        findById(id);
        repository.deleteById(id);
    }
}

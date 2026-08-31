package com.santech.seims.service;

import com.santech.seims.entity.Equipment;
import com.santech.seims.exception.ResourceNotFoundException;
import com.santech.seims.repository.EquipmentRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
@RequiredArgsConstructor
public class EquipmentService {

    private final EquipmentRepository repository;

    public List<Equipment> findAll() { return repository.findAll(); }

    public Equipment findById(Long id) {
        return repository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Equipment not found with id: " + id));
    }

    public Equipment save(Equipment equipment) { return repository.save(equipment); }

    public Equipment update(Long id, Equipment updated) {
        Equipment existing = findById(id);
        existing.setName(updated.getName());
        existing.setSerialNumber(updated.getSerialNumber());
        existing.setStatus(updated.getStatus());
        existing.setCategory(updated.getCategory());
        existing.setLocation(updated.getLocation());
        return repository.save(existing);
    }

    public void delete(Long id) {
        findById(id);
        repository.deleteById(id);
    }
}

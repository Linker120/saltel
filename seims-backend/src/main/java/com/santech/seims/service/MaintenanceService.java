package com.santech.seims.service;

import com.santech.seims.entity.Maintenance;
import com.santech.seims.exception.ResourceNotFoundException;
import com.santech.seims.repository.MaintenanceRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
@RequiredArgsConstructor
public class MaintenanceService {

    private final MaintenanceRepository repository;

    public List<Maintenance> findAll() { return repository.findAll(); }

    public Maintenance findById(Long id) {
        return repository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Maintenance not found with id: " + id));
    }

    public Maintenance save(Maintenance maintenance) { return repository.save(maintenance); }

    public Maintenance update(Long id, Maintenance updated) {
        Maintenance existing = findById(id);
        existing.setType(updated.getType());
        existing.setStatus(updated.getStatus());
        existing.setScheduledDate(updated.getScheduledDate());
        existing.setCompletedDate(updated.getCompletedDate());
        existing.setNotes(updated.getNotes());
        existing.setEquipment(updated.getEquipment());
        existing.setTechnician(updated.getTechnician());
        return repository.save(existing);
    }

    public void delete(Long id) {
        findById(id);
        repository.deleteById(id);
    }

    public List<Maintenance> findByEquipment(Long equipmentId) {
        return repository.findByEquipmentId(equipmentId);
    }

    public List<Maintenance> findByTechnician(Long technicianId) {
        return repository.findByTechnicianId(technicianId);
    }
}

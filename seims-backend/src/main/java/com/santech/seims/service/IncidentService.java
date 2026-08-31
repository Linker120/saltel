package com.santech.seims.service;

import com.santech.seims.entity.Incident;
import com.santech.seims.exception.ResourceNotFoundException;
import com.santech.seims.repository.IncidentRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
@RequiredArgsConstructor
public class IncidentService {

    private final IncidentRepository repository;

    public List<Incident> findAll() { return repository.findAll(); }

    public Incident findById(Long id) {
        return repository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Incident not found with id: " + id));
    }

    public Incident save(Incident incident) { return repository.save(incident); }

    public Incident update(Long id, Incident updated) {
        Incident existing = findById(id);
        existing.setDescription(updated.getDescription());
        existing.setSeverity(updated.getSeverity());
        existing.setStatus(updated.getStatus());
        existing.setResolvedAt(updated.getResolvedAt());
        existing.setEquipment(updated.getEquipment());
        existing.setReportedBy(updated.getReportedBy());
        return repository.save(existing);
    }

    public void delete(Long id) {
        findById(id);
        repository.deleteById(id);
    }

    public List<Incident> findByEquipment(Long equipmentId) {
        return repository.findByEquipmentId(equipmentId);
    }
}

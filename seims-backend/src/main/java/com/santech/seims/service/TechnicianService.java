package com.santech.seims.service;

import com.santech.seims.entity.Maintenance;
import com.santech.seims.entity.Technician;
import com.santech.seims.exception.ResourceNotFoundException;
import com.santech.seims.repository.MaintenanceRepository;
import com.santech.seims.repository.TechnicianRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
@RequiredArgsConstructor
public class TechnicianService {

    private final TechnicianRepository repository;
    private final MaintenanceRepository maintenanceRepository;

    public List<Technician> findAll() { return repository.findAll(); }

    public Technician findById(Long id) {
        return repository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Technician not found with id: " + id));
    }

    public Technician save(Technician technician) { return repository.save(technician); }

    public Technician update(Long id, Technician updated) {
        Technician existing = findById(id);
        existing.setFirstName(updated.getFirstName());
        existing.setLastName(updated.getLastName());
        existing.setEmail(updated.getEmail());
        existing.setPhone(updated.getPhone());
        existing.setSpecialization(updated.getSpecialization());
        existing.setStatus(updated.getStatus());
        return repository.save(existing);
    }

    public void delete(Long id) {
        findById(id);
        repository.deleteById(id);
    }

    public List<Maintenance> findMaintenanceByTechnician(Long technicianId) {
        findById(technicianId);
        return maintenanceRepository.findByTechnicianId(technicianId);
    }
}

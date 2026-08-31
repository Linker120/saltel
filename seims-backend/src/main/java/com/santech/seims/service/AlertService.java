package com.santech.seims.service;

import com.santech.seims.entity.Alert;
import com.santech.seims.exception.ResourceNotFoundException;
import com.santech.seims.repository.AlertRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.time.LocalDateTime;
import java.util.List;

@Service
@RequiredArgsConstructor
public class AlertService {

    private final AlertRepository repository;

    public List<Alert> findAll() { return repository.findAll(); }

    public Alert findById(Long id) {
        return repository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Alert not found with id: " + id));
    }

    public Alert save(Alert alert) { return repository.save(alert); }

    public Alert update(Long id, Alert updated) {
        Alert existing = findById(id);
        existing.setType(updated.getType());
        existing.setMessage(updated.getMessage());
        existing.setSeverity(updated.getSeverity());
        existing.setStatus(updated.getStatus());
        existing.setEquipment(updated.getEquipment());
        return repository.save(existing);
    }

    public void delete(Long id) {
        findById(id);
        repository.deleteById(id);
    }

    public Alert acknowledge(Long id) {
        Alert alert = findById(id);
        alert.setStatus(Alert.AlertStatus.ACKNOWLEDGED);
        alert.setAcknowledgedAt(LocalDateTime.now());
        return repository.save(alert);
    }

    public List<Alert> findByEquipment(Long equipmentId) {
        return repository.findByEquipmentId(equipmentId);
    }
}

package com.santech.seims.repository;

import com.santech.seims.entity.Incident;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface IncidentRepository extends JpaRepository<Incident, Long> {
    List<Incident> findByEquipmentId(Long equipmentId);
}

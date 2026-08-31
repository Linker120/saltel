package com.santech.seims.repository;

import com.santech.seims.entity.Maintenance;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface MaintenanceRepository extends JpaRepository<Maintenance, Long> {
    List<Maintenance> findByEquipmentId(Long equipmentId);
    List<Maintenance> findByTechnicianId(Long technicianId);
}

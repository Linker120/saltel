package com.santech.seims.repository;

import com.santech.seims.entity.Alert;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface AlertRepository extends JpaRepository<Alert, Long> {
    List<Alert> findByEquipmentId(Long equipmentId);
}

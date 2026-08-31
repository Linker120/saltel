package com.santech.seims.repository;

import com.santech.seims.entity.IoTDevice;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface IoTDeviceRepository extends JpaRepository<IoTDevice, Long> {
    List<IoTDevice> findByEquipmentId(Long equipmentId);
}

package com.santech.seims.repository;

import com.santech.seims.entity.SensorReading;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface SensorReadingRepository extends JpaRepository<SensorReading, Long> {
    List<SensorReading> findByDeviceId(Long deviceId);
    List<SensorReading> findBySensorId(Long sensorId);
}

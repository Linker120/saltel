package com.santech.seims.repository;

import com.santech.seims.entity.Sensor;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface SensorRepository extends JpaRepository<Sensor, Long> {
    List<Sensor> findByDeviceId(Long deviceId);
}

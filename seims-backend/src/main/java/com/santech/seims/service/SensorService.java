package com.santech.seims.service;

import com.santech.seims.entity.Sensor;
import com.santech.seims.entity.SensorReading;
import com.santech.seims.exception.ResourceNotFoundException;
import com.santech.seims.repository.SensorReadingRepository;
import com.santech.seims.repository.SensorRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class SensorService {

    private final SensorRepository repository;
    private final SensorReadingRepository readingRepository;

    public List<Sensor> findAll() { return repository.findAll(); }

    public Sensor findById(Long id) {
        return repository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Sensor not found with id: " + id));
    }

    public List<Sensor> findByDevice(Long deviceId) {
        return repository.findByDeviceId(deviceId);
    }

    public Sensor save(Sensor sensor) { return repository.save(sensor); }

    public Sensor update(Long id, Sensor updated) {
        Sensor existing = findById(id);
        existing.setName(updated.getName());
        existing.setUnit(updated.getUnit());
        existing.setDevice(updated.getDevice());
        return repository.save(existing);
    }

    public void delete(Long id) {
        findById(id);
        repository.deleteById(id);
    }

    public SensorReading saveReading(SensorReading reading) {
        return readingRepository.save(reading);
    }

    public List<SensorReading> findReadingsBySensor(Long sensorId) {
        findById(sensorId); // validate sensor exists
        return readingRepository.findBySensorId(sensorId);
    }
}

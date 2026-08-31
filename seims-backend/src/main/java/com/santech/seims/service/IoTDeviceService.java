package com.santech.seims.service;

import com.santech.seims.entity.IoTDevice;
import com.santech.seims.entity.SensorReading;
import com.santech.seims.exception.ResourceNotFoundException;
import com.santech.seims.repository.IoTDeviceRepository;
import com.santech.seims.repository.SensorReadingRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
@RequiredArgsConstructor
public class IoTDeviceService {

    private final IoTDeviceRepository repository;
    private final SensorReadingRepository readingRepository;

    public List<IoTDevice> findAll() { return repository.findAll(); }

    public IoTDevice findById(Long id) {
        return repository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("IoT Device not found with id: " + id));
    }

    public IoTDevice save(IoTDevice device) { return repository.save(device); }

    public IoTDevice update(Long id, IoTDevice updated) {
        IoTDevice existing = findById(id);
        existing.setDeviceCode(updated.getDeviceCode());
        existing.setType(updated.getType());
        existing.setStatus(updated.getStatus());
        existing.setEquipment(updated.getEquipment());
        return repository.save(existing);
    }

    public void delete(Long id) {
        findById(id);
        repository.deleteById(id);
    }

    public List<SensorReading> getReadingsByDevice(Long deviceId) {
        findById(deviceId);
        return readingRepository.findByDeviceId(deviceId);
    }
}

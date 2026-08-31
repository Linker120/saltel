package com.santech.seims.service;

import com.santech.seims.entity.Location;
import com.santech.seims.exception.ResourceNotFoundException;
import com.santech.seims.repository.LocationRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class LocationService {

    private final LocationRepository repository;

    public List<Location> findAll() { return repository.findAll(); }

    public Location findById(Long id) {
        return repository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Location not found with id: " + id));
    }

    public Location save(Location location) { return repository.save(location); }

    public Location update(Long id, Location updated) {
        Location existing = findById(id);
        existing.setName(updated.getName());
        existing.setBuilding(updated.getBuilding());
        existing.setFloor(updated.getFloor());
        existing.setRoom(updated.getRoom());
        return repository.save(existing);
    }

    public void delete(Long id) {
        findById(id);
        repository.deleteById(id);
    }
}

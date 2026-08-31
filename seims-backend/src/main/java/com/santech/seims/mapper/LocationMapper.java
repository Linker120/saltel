package com.santech.seims.mapper;

import com.santech.seims.dto.location.LocationRequest;
import com.santech.seims.dto.location.LocationResponse;
import com.santech.seims.entity.Location;
import org.springframework.stereotype.Component;

@Component
public class LocationMapper {

    public LocationResponse toResponse(Location location) {
        LocationResponse response = new LocationResponse();
        response.setId(location.getId());
        response.setName(location.getName());
        response.setBuilding(location.getBuilding());
        response.setFloor(location.getFloor());
        response.setRoom(location.getRoom());
        return response;
    }

    public Location toEntity(LocationRequest request) {
        Location location = new Location();
        location.setName(request.getName());
        location.setBuilding(request.getBuilding());
        location.setFloor(request.getFloor());
        location.setRoom(request.getRoom());
        return location;
    }
}

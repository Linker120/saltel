package com.santech.seims.mapper;

import com.santech.seims.dto.technician.TechnicianRequest;
import com.santech.seims.dto.technician.TechnicianResponse;
import com.santech.seims.entity.Technician;
import org.springframework.stereotype.Component;

@Component
public class TechnicianMapper {

    public TechnicianResponse toResponse(Technician technician) {
        TechnicianResponse response = new TechnicianResponse();
        response.setId(technician.getId());
        response.setFirstName(technician.getFirstName());
        response.setLastName(technician.getLastName());
        response.setEmail(technician.getEmail());
        response.setPhone(technician.getPhone());
        response.setSpecialization(technician.getSpecialization());
        response.setStatus(technician.getStatus());
        return response;
    }

    public Technician toEntity(TechnicianRequest request) {
        Technician technician = new Technician();
        technician.setFirstName(request.getFirstName());
        technician.setLastName(request.getLastName());
        technician.setEmail(request.getEmail());
        technician.setPhone(request.getPhone());
        technician.setSpecialization(request.getSpecialization());
        if (request.getStatus() != null) {
            technician.setStatus(request.getStatus());
        }
        return technician;
    }
}

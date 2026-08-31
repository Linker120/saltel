package com.santech.seims.mapper;

import com.santech.seims.dto.maintenance.MaintenanceRequest;
import com.santech.seims.dto.maintenance.MaintenanceResponse;
import com.santech.seims.entity.Equipment;
import com.santech.seims.entity.Maintenance;
import com.santech.seims.entity.Technician;
import org.springframework.stereotype.Component;

@Component
public class MaintenanceMapper {

    public MaintenanceResponse toResponse(Maintenance maintenance) {
        MaintenanceResponse response = new MaintenanceResponse();
        response.setId(maintenance.getId());
        response.setType(maintenance.getType());
        response.setStatus(maintenance.getStatus());
        response.setScheduledDate(maintenance.getScheduledDate());
        response.setCompletedDate(maintenance.getCompletedDate());
        response.setNotes(maintenance.getNotes());

        if (maintenance.getEquipment() != null) {
            response.setEquipmentId(maintenance.getEquipment().getId());
            response.setEquipmentName(maintenance.getEquipment().getName());
        }
        if (maintenance.getTechnician() != null) {
            response.setTechnicianId(maintenance.getTechnician().getId());
            response.setTechnicianName(
                maintenance.getTechnician().getFirstName() + " " + maintenance.getTechnician().getLastName()
            );
        }
        return response;
    }

    public Maintenance toEntity(MaintenanceRequest request) {
        Maintenance maintenance = new Maintenance();
        maintenance.setType(request.getType());
        if (request.getStatus() != null) {
            maintenance.setStatus(request.getStatus());
        }
        maintenance.setScheduledDate(request.getScheduledDate());
        maintenance.setCompletedDate(request.getCompletedDate());
        maintenance.setNotes(request.getNotes());

        if (request.getEquipmentId() != null) {
            Equipment equipment = new Equipment();
            equipment.setId(request.getEquipmentId());
            maintenance.setEquipment(equipment);
        }
        if (request.getTechnicianId() != null) {
            Technician tech = new Technician();
            tech.setId(request.getTechnicianId());
            maintenance.setTechnician(tech);
        }
        return maintenance;
    }
}

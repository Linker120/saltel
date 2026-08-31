package com.santech.seims.mapper;

import com.santech.seims.dto.incident.IncidentRequest;
import com.santech.seims.dto.incident.IncidentResponse;
import com.santech.seims.entity.Equipment;
import com.santech.seims.entity.Incident;
import com.santech.seims.entity.Technician;
import org.springframework.stereotype.Component;

@Component
public class IncidentMapper {

    public IncidentResponse toResponse(Incident incident) {
        IncidentResponse response = new IncidentResponse();
        response.setId(incident.getId());
        response.setDescription(incident.getDescription());
        response.setSeverity(incident.getSeverity());
        response.setStatus(incident.getStatus());
        response.setReportedAt(incident.getReportedAt());
        response.setResolvedAt(incident.getResolvedAt());

        if (incident.getEquipment() != null) {
            response.setEquipmentId(incident.getEquipment().getId());
            response.setEquipmentName(incident.getEquipment().getName());
        }
        if (incident.getReportedBy() != null) {
            response.setReportedById(incident.getReportedBy().getId());
            response.setReportedByName(
                incident.getReportedBy().getFirstName() + " " + incident.getReportedBy().getLastName()
            );
        }
        return response;
    }

    public Incident toEntity(IncidentRequest request) {
        Incident incident = new Incident();
        incident.setDescription(request.getDescription());
        incident.setSeverity(request.getSeverity());
        if (request.getStatus() != null) {
            incident.setStatus(request.getStatus());
        }
        incident.setResolvedAt(request.getResolvedAt());

        if (request.getEquipmentId() != null) {
            Equipment equipment = new Equipment();
            equipment.setId(request.getEquipmentId());
            incident.setEquipment(equipment);
        }
        if (request.getReportedById() != null) {
            Technician tech = new Technician();
            tech.setId(request.getReportedById());
            incident.setReportedBy(tech);
        }
        return incident;
    }
}

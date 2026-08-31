package com.santech.seims.mapper;

import com.santech.seims.dto.alert.AlertRequest;
import com.santech.seims.dto.alert.AlertResponse;
import com.santech.seims.entity.Alert;
import com.santech.seims.entity.Equipment;
import org.springframework.stereotype.Component;

@Component
public class AlertMapper {

    public AlertResponse toResponse(Alert alert) {
        AlertResponse response = new AlertResponse();
        response.setId(alert.getId());
        response.setType(alert.getType());
        response.setMessage(alert.getMessage());
        response.setSeverity(alert.getSeverity());
        response.setStatus(alert.getStatus());
        response.setCreatedAt(alert.getCreatedAt());
        response.setAcknowledgedAt(alert.getAcknowledgedAt());

        if (alert.getEquipment() != null) {
            response.setEquipmentId(alert.getEquipment().getId());
            response.setEquipmentName(alert.getEquipment().getName());
        }
        if (alert.getAcknowledgedBy() != null) {
            response.setAcknowledgedById(alert.getAcknowledgedBy().getId());
            response.setAcknowledgedByName(
                alert.getAcknowledgedBy().getFirstName() + " " + alert.getAcknowledgedBy().getLastName()
            );
        }
        return response;
    }

    public Alert toEntity(AlertRequest request) {
        Alert alert = new Alert();
        alert.setType(request.getType());
        alert.setMessage(request.getMessage());
        alert.setSeverity(request.getSeverity());
        if (request.getStatus() != null) {
            alert.setStatus(request.getStatus());
        }
        if (request.getEquipmentId() != null) {
            Equipment equipment = new Equipment();
            equipment.setId(request.getEquipmentId());
            alert.setEquipment(equipment);
        }
        return alert;
    }
}

package com.santech.seims.dto.maintenance;

import com.santech.seims.entity.Maintenance.MaintenanceType;
import com.santech.seims.entity.Maintenance.MaintenanceStatus;
import lombok.Data;

import java.time.LocalDate;

@Data
public class MaintenanceResponse {

    private Long id;
    private MaintenanceType type;
    private MaintenanceStatus status;
    private LocalDate scheduledDate;
    private LocalDate completedDate;
    private String notes;
    private Long equipmentId;
    private String equipmentName;
    private Long technicianId;
    private String technicianName;
}

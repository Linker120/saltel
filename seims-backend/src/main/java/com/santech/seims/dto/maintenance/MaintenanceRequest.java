package com.santech.seims.dto.maintenance;

import com.santech.seims.entity.Maintenance.MaintenanceType;
import com.santech.seims.entity.Maintenance.MaintenanceStatus;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

import java.time.LocalDate;

@Data
public class MaintenanceRequest {

    @NotNull(message = "Type is required")
    private MaintenanceType type;

    private MaintenanceStatus status;

    @NotNull(message = "Scheduled date is required")
    private LocalDate scheduledDate;

    private LocalDate completedDate;

    private String notes;

    @NotNull(message = "Equipment ID is required")
    private Long equipmentId;

    private Long technicianId;
}

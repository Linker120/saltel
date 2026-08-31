package com.santech.seims.dto.incident;

import com.santech.seims.entity.Incident.Severity;
import com.santech.seims.entity.Incident.IncidentStatus;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

import java.time.LocalDateTime;

@Data
public class IncidentRequest {

    @NotBlank(message = "Description is required")
    private String description;

    @NotNull(message = "Severity is required")
    private Severity severity;

    private IncidentStatus status;

    private LocalDateTime resolvedAt;

    @NotNull(message = "Equipment ID is required")
    private Long equipmentId;

    private Long reportedById;
}

package com.santech.seims.dto.incident;

import com.santech.seims.entity.Incident.Severity;
import com.santech.seims.entity.Incident.IncidentStatus;
import lombok.Data;

import java.time.LocalDateTime;

@Data
public class IncidentResponse {

    private Long id;
    private String description;
    private Severity severity;
    private IncidentStatus status;
    private LocalDateTime reportedAt;
    private LocalDateTime resolvedAt;
    private Long equipmentId;
    private String equipmentName;
    private Long reportedById;
    private String reportedByName;
}

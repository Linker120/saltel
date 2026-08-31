package com.santech.seims.dto.alert;

import com.santech.seims.entity.Alert.Severity;
import com.santech.seims.entity.Alert.AlertStatus;
import lombok.Data;

import java.time.LocalDateTime;

@Data
public class AlertResponse {

    private Long id;
    private String type;
    private String message;
    private Severity severity;
    private AlertStatus status;
    private LocalDateTime createdAt;
    private LocalDateTime acknowledgedAt;
    private Long equipmentId;
    private String equipmentName;
    private Long acknowledgedById;
    private String acknowledgedByName;
}

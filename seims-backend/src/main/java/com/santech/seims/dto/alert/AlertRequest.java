package com.santech.seims.dto.alert;

import com.santech.seims.entity.Alert.Severity;
import com.santech.seims.entity.Alert.AlertStatus;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
public class AlertRequest {

    @NotBlank(message = "Type is required")
    private String type;

    @NotBlank(message = "Message is required")
    private String message;

    @NotNull(message = "Severity is required")
    private Severity severity;

    private AlertStatus status;

    @NotNull(message = "Equipment ID is required")
    private Long equipmentId;
}

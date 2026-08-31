package com.santech.seims.dto.location;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class LocationRequest {

    @NotBlank(message = "Name is required")
    private String name;

    private String building;
    private String floor;
    private String room;
}

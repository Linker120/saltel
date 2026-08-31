package com.santech.seims.dto.location;

import lombok.Data;

@Data
public class LocationResponse {

    private Long id;
    private String name;
    private String building;
    private String floor;
    private String room;
}

package com.santech.seims.dto.technician;

import com.santech.seims.entity.Technician.TechnicianStatus;
import lombok.Data;

@Data
public class TechnicianResponse {

    private Long id;
    private String firstName;
    private String lastName;
    private String email;
    private String phone;
    private String specialization;
    private TechnicianStatus status;
}

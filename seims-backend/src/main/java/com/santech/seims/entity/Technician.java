package com.santech.seims.entity;

import jakarta.persistence.*;
import lombok.Data;

@Data
@Entity
@Table(name = "technician")
public class Technician {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String firstName;

    @Column(nullable = false)
    private String lastName;

    @Column(nullable = false, unique = true)
    private String email;

    private String phone;
    private String specialization;

    @Enumerated(EnumType.STRING)
    private TechnicianStatus status = TechnicianStatus.AVAILABLE;

    public enum TechnicianStatus { AVAILABLE, BUSY, OFF_DUTY }
}

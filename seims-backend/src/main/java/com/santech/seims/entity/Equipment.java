package com.santech.seims.entity;

import jakarta.persistence.*;
import lombok.Data;

@Data
@Entity
@Table(name = "equipment")
public class Equipment {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String name;

    @Column(unique = true)
    private String serialNumber;

    @Enumerated(EnumType.STRING)
    private EquipmentStatus status = EquipmentStatus.ACTIVE;

    @ManyToOne
    @JoinColumn(name = "category_id")
    private EquipmentCategory category;

    @ManyToOne
    @JoinColumn(name = "location_id")
    private Location location;

    public enum EquipmentStatus { ACTIVE, INACTIVE, UNDER_MAINTENANCE, DECOMMISSIONED }
}

package com.santech.seims.entity;

import jakarta.persistence.*;
import lombok.Data;

@Data
@Entity
@Table(name = "iot_device")
public class IoTDevice {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true)
    private String deviceCode;

    @Column(nullable = false)
    private String type;

    @Enumerated(EnumType.STRING)
    private DeviceStatus status = DeviceStatus.ONLINE;

    @ManyToOne
    @JoinColumn(name = "equipment_id")
    private Equipment equipment;

    public enum DeviceStatus { ONLINE, OFFLINE, FAULTY }
}

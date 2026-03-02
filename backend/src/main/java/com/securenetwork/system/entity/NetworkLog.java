package com.securenetwork.system.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.hibernate.annotations.CreationTimestamp;

import java.time.LocalDateTime;

@Entity
@Table(name = "network_logs", indexes = {
    @Index(name = "idx_source_ip", columnList = "source_ip"),
    @Index(name = "idx_destination_ip", columnList = "destination_ip"),
    @Index(name = "idx_protocol", columnList = "protocol"),
    @Index(name = "idx_timestamp", columnList = "timestamp"),
    @Index(name = "idx_composite", columnList = "source_ip, destination_ip, timestamp")
})
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class NetworkLog {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long logId;

    @Column(nullable = false, length = 45)
    private String sourceIp;

    @Column(nullable = false, length = 45)
    private String destinationIp;

    @Column(nullable = false, length = 50)
    private String protocol;

    @Column(nullable = true)
    private Integer sourcePort;

    @Column(nullable = true)
    private Integer destinationPort;

    @Column(nullable = true)
    private Integer packetSize;

    @Lob
    @Column(nullable = true)
    private byte[] payloadData;

    @Column(nullable = false)
    private LocalDateTime timestamp;

    @CreationTimestamp
    @Column(nullable = false, updatable = false)
    private LocalDateTime createdAt;
}

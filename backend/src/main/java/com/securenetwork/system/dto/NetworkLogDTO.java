package com.securenetwork.system.dto;

import com.securenetwork.system.entity.NetworkLog;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class NetworkLogDTO {
    private Long logId;
    private String sourceIp;
    private String destinationIp;
    private String protocol;
    private Integer sourcePort;
    private Integer destinationPort;
    private Integer packetSize;
    private LocalDateTime timestamp;

    public static NetworkLogDTO fromEntity(NetworkLog log) {
        return NetworkLogDTO.builder()
                .logId(log.getLogId())
                .sourceIp(log.getSourceIp())
                .destinationIp(log.getDestinationIp())
                .protocol(log.getProtocol())
                .sourcePort(log.getSourcePort())
                .destinationPort(log.getDestinationPort())
                .packetSize(log.getPacketSize())
                .timestamp(log.getTimestamp())
                .build();
    }
}

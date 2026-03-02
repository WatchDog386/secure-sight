package com.securenetwork.system.packet;

import com.securenetwork.system.entity.NetworkLog;
import com.securenetwork.system.service.NetworkLogService;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class NetworkPacket {
    private String packetId;
    private String sourceIP;
    private String destinationIP;
    private String protocol;
    private Integer size;
    private Long timestamp;
    private Integer sourcePort;
    private Integer destinationPort;
    private byte[] payload;

    /**
     * Convert NetworkPacket to NetworkLog entity for database storage
     */
    public NetworkLog toNetworkLog() {
        return NetworkLog.builder()
                .sourceIp(this.sourceIP)
                .destinationIp(this.destinationIP)
                .protocol(this.protocol)
                .sourcePort(this.sourcePort)
                .destinationPort(this.destinationPort)
                .packetSize(this.size)
                .payloadData(this.payload)
                .timestamp(java.time.LocalDateTime.now())
                .build();
    }
}

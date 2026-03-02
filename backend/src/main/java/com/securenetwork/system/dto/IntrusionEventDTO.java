package com.securenetwork.system.dto;

import com.securenetwork.system.entity.IntrusionEvent;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class IntrusionEventDTO {
    private Long eventId;
    private String eventType;
    private String severity;
    private String description;
    private String sourceIp;
    private String destinationIp;
    private String status;
    private String ruleId;
    private LocalDateTime timestamp;

    public static IntrusionEventDTO fromEntity(IntrusionEvent event) {
        return IntrusionEventDTO.builder()
                .eventId(event.getEventId())
                .eventType(event.getEventType())
                .severity(event.getSeverity().toString())
                .description(event.getDescription())
                .sourceIp(event.getSourceIp())
                .destinationIp(event.getDestinationIp())
                .status(event.getStatus().toString())
                .ruleId(event.getRuleId())
                .timestamp(event.getTimestamp())
                .build();
    }
}

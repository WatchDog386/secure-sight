package com.securenetwork.system.dto;

import com.securenetwork.system.entity.Alert;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class AlertDTO {
    private Long alertId;
    private String message;
    private String alertType;
    private String severity;
    private Boolean isRead;
    private Boolean resolved;
    private LocalDateTime timestamp;

    public static AlertDTO fromEntity(Alert alert) {
        return AlertDTO.builder()
                .alertId(alert.getAlertId())
                .message(alert.getMessage())
                .alertType(alert.getAlertType().toString())
                .severity(alert.getSeverity().toString())
                .isRead(alert.getIsRead())
                .resolved(alert.getResolved())
                .timestamp(alert.getTimestamp())
                .build();
    }
}

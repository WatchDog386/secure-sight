package com.securenetwork.system.service;

import com.securenetwork.system.dto.AlertDTO;
import com.securenetwork.system.entity.Alert;
import com.securenetwork.system.entity.IntrusionEvent;
import com.securenetwork.system.repository.AlertRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class AlertService {

    @Autowired
    private AlertRepository alertRepository;

    public AlertDTO createAlert(Alert alert) {
        Alert saved = alertRepository.save(alert);
        return AlertDTO.fromEntity(saved);
    }

    public void createAlertFromIntrusionEvent(IntrusionEvent event) {
        Alert alert = Alert.builder()
                .intrusionEvent(event)
                .message("Security Alert: " + event.getEventType() + " - " + event.getDescription())
                .alertType(Alert.AlertType.INTRUSION)
                .severity(mapSeverity(event.getSeverity()))
                .timestamp(LocalDateTime.now())
                .build();
        alertRepository.save(alert);
    }

    private Alert.AlertSeverity mapSeverity(IntrusionEvent.Severity severity) {
        return switch (severity) {
            case CRITICAL -> Alert.AlertSeverity.CRITICAL;
            case HIGH -> Alert.AlertSeverity.WARNING;
            case MEDIUM -> Alert.AlertSeverity.WARNING;
            case LOW -> Alert.AlertSeverity.INFO;
        };
    }

    public List<AlertDTO> getUnreadAlerts() {
        return alertRepository.findByIsReadFalse()
                .stream()
                .map(AlertDTO::fromEntity)
                .collect(Collectors.toList());
    }

    public List<AlertDTO> getUnresolvedAlerts() {
        return alertRepository.findByResolvedFalse()
                .stream()
                .map(AlertDTO::fromEntity)
                .collect(Collectors.toList());
    }

    public List<AlertDTO> getUnreadAndUnresolvedAlerts() {
        return alertRepository.findUnreadAndUnresolvedAlerts()
                .stream()
                .map(AlertDTO::fromEntity)
                .collect(Collectors.toList());
    }

    public List<AlertDTO> getAlertsBySeverity(Alert.AlertSeverity severity) {
        return alertRepository.findBySeverity(severity)
                .stream()
                .map(AlertDTO::fromEntity)
                .collect(Collectors.toList());
    }

    public List<AlertDTO> getAlertsByType(Alert.AlertType alertType) {
        return alertRepository.findByAlertType(alertType)
                .stream()
                .map(AlertDTO::fromEntity)
                .collect(Collectors.toList());
    }

    public List<AlertDTO> getAlertsByTimeRange(LocalDateTime start, LocalDateTime end) {
        return alertRepository.findByTimestampRange(start, end)
                .stream()
                .map(AlertDTO::fromEntity)
                .collect(Collectors.toList());
    }

    public Long countCriticalUnresolvedAlerts() {
        return alertRepository.countBySeverityAndNotResolved(Alert.AlertSeverity.CRITICAL);
    }

    public Page<AlertDTO> getAllAlerts(Pageable pageable) {
        return alertRepository.findAll(pageable)
                .map(AlertDTO::fromEntity);
    }

    public AlertDTO markAlertAsRead(Long alertId) {
        Alert alert = alertRepository.findById(alertId)
                .orElseThrow(() -> new RuntimeException("Alert not found"));
        alert.setIsRead(true);
        return AlertDTO.fromEntity(alertRepository.save(alert));
    }

    public AlertDTO resolveAlert(Long alertId) {
        Alert alert = alertRepository.findById(alertId)
                .orElseThrow(() -> new RuntimeException("Alert not found"));
        alert.setResolved(true);
        alert.setResolvedAt(LocalDateTime.now());
        return AlertDTO.fromEntity(alertRepository.save(alert));
    }

    public long getTotalAlertsCount() {
        return alertRepository.count();
    }
}

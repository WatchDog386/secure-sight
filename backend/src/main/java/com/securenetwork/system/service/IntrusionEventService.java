package com.securenetwork.system.service;

import com.securenetwork.system.dto.IntrusionEventDTO;
import com.securenetwork.system.entity.IntrusionEvent;
import com.securenetwork.system.repository.IntrusionEventRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class IntrusionEventService {

    @Autowired
    private IntrusionEventRepository intrusionEventRepository;

    @Autowired
    private AlertService alertService;

    public IntrusionEventDTO createEvent(IntrusionEvent event) {
        IntrusionEvent saved = intrusionEventRepository.save(event);
        
        // Auto-create alert for critical events
        if (event.getSeverity() == IntrusionEvent.Severity.CRITICAL) {
            alertService.createAlertFromIntrusionEvent(saved);
        }
        
        return IntrusionEventDTO.fromEntity(saved);
    }

    public List<IntrusionEventDTO> getEventsByType(String eventType) {
        return intrusionEventRepository.findByEventType(eventType)
                .stream()
                .map(IntrusionEventDTO::fromEntity)
                .collect(Collectors.toList());
    }

    public List<IntrusionEventDTO> getEventsBySeverity(IntrusionEvent.Severity severity) {
        return intrusionEventRepository.findBySeverity(severity)
                .stream()
                .map(IntrusionEventDTO::fromEntity)
                .collect(Collectors.toList());
    }

    public List<IntrusionEventDTO> getEventsByStatus(IntrusionEvent.EventStatus status) {
        return intrusionEventRepository.findByStatus(status)
                .stream()
                .map(IntrusionEventDTO::fromEntity)
                .collect(Collectors.toList());
    }

    public List<IntrusionEventDTO> getEventsBySourceIp(String sourceIp) {
        return intrusionEventRepository.findBySourceIp(sourceIp)
                .stream()
                .map(IntrusionEventDTO::fromEntity)
                .collect(Collectors.toList());
    }

    public List<IntrusionEventDTO> getCriticalActiveEvents() {
        return intrusionEventRepository.findBySeverityAndStatus(
                IntrusionEvent.Severity.CRITICAL,
                IntrusionEvent.EventStatus.DETECTED
        ).stream()
        .map(IntrusionEventDTO::fromEntity)
        .collect(Collectors.toList());
    }

    public List<IntrusionEventDTO> getEventsByTimeRange(LocalDateTime start, LocalDateTime end) {
        return intrusionEventRepository.findByTimestampRange(start, end)
                .stream()
                .map(IntrusionEventDTO::fromEntity)
                .collect(Collectors.toList());
    }

    public Long countActiveBySourceIp(String sourceIp) {
        return intrusionEventRepository.countActiveBySourceIp(sourceIp);
    }

    public Page<IntrusionEventDTO> getAllEvents(Pageable pageable) {
        return intrusionEventRepository.findAll(pageable)
                .map(IntrusionEventDTO::fromEntity);
    }

    public long getTotalEventsCount() {
        return intrusionEventRepository.count();
    }

    public IntrusionEventDTO updateEventStatus(Long eventId, IntrusionEvent.EventStatus newStatus) {
        IntrusionEvent event = intrusionEventRepository.findById(eventId)
                .orElseThrow(() -> new RuntimeException("Event not found"));
        event.setStatus(newStatus);
        return IntrusionEventDTO.fromEntity(intrusionEventRepository.save(event));
    }
}

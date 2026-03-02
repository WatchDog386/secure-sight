package com.securenetwork.system.controller;

import com.securenetwork.system.dto.IntrusionEventDTO;
import com.securenetwork.system.entity.IntrusionEvent;
import com.securenetwork.system.service.IntrusionEventService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/intrusions")
@CrossOrigin(origins = {"http://localhost:3000", "http://localhost:5173", "http://127.0.0.1:5173"})
public class IntrusionEventController {

    @Autowired
    private IntrusionEventService intrusionEventService;

    @PostMapping
    @PreAuthorize("hasAnyRole('ADMIN', 'ANALYST')")
    public ResponseEntity<IntrusionEventDTO> createEvent(@RequestBody IntrusionEvent event) {
        return ResponseEntity.ok(intrusionEventService.createEvent(event));
    }

    @GetMapping
    @PreAuthorize("hasAnyRole('ADMIN', 'ANALYST')")
    public ResponseEntity<Page<IntrusionEventDTO>> getAllEvents(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size) {
        Pageable pageable = PageRequest.of(page, size);
        return ResponseEntity.ok(intrusionEventService.getAllEvents(pageable));
    }

    @GetMapping("/critical")
    @PreAuthorize("hasAnyRole('ADMIN', 'ANALYST')")
    public ResponseEntity<List<IntrusionEventDTO>> getCriticalActiveEvents() {
        return ResponseEntity.ok(intrusionEventService.getCriticalActiveEvents());
    }

    @GetMapping("/by-type/{eventType}")
    @PreAuthorize("hasAnyRole('ADMIN', 'ANALYST')")
    public ResponseEntity<List<IntrusionEventDTO>> getEventsByType(@PathVariable String eventType) {
        return ResponseEntity.ok(intrusionEventService.getEventsByType(eventType));
    }

    @GetMapping("/by-severity/{severity}")
    @PreAuthorize("hasAnyRole('ADMIN', 'ANALYST')")
    public ResponseEntity<List<IntrusionEventDTO>> getEventsBySeverity(@PathVariable String severity) {
        return ResponseEntity.ok(intrusionEventService.getEventsBySeverity(
                IntrusionEvent.Severity.valueOf(severity)));
    }

    @GetMapping("/by-source/{sourceIp}")
    @PreAuthorize("hasAnyRole('ADMIN', 'ANALYST')")
    public ResponseEntity<List<IntrusionEventDTO>> getEventsBySourceIp(@PathVariable String sourceIp) {
        return ResponseEntity.ok(intrusionEventService.getEventsBySourceIp(sourceIp));
    }

    @PutMapping("/{eventId}/status")
    @PreAuthorize("hasAnyRole('ADMIN', 'ANALYST')")
    public ResponseEntity<IntrusionEventDTO> updateEventStatus(
            @PathVariable Long eventId,
            @RequestParam String status) {
        return ResponseEntity.ok(intrusionEventService.updateEventStatus(eventId, 
                IntrusionEvent.EventStatus.valueOf(status)));
    }

    @GetMapping("/stats")
    @PreAuthorize("hasAnyRole('ADMIN', 'ANALYST')")
    public ResponseEntity<Long> getTotalEventsCount() {
        return ResponseEntity.ok(intrusionEventService.getTotalEventsCount());
    }
}

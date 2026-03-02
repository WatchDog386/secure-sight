package com.securenetwork.system.controller;

import com.securenetwork.system.dto.DashboardStatsDTO;
import com.securenetwork.system.service.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/dashboard")
@CrossOrigin(origins = {"http://localhost:3000", "http://localhost:5173", "http://127.0.0.1:5173"})
public class DashboardController {

    @Autowired
    private IntrusionEventService intrusionEventService;

    @Autowired
    private NetworkLogService networkLogService;

    @Autowired
    private VulnerabilityService vulnerabilityService;

    @Autowired
    private AlertService alertService;

    @GetMapping("/stats")
    @PreAuthorize("hasAnyRole('ADMIN', 'ANALYST', 'USER')")
    public ResponseEntity<DashboardStatsDTO> getDashboardStats() {
        DashboardStatsDTO stats = DashboardStatsDTO.builder()
                .activeThreats(intrusionEventService.getTotalEventsCount())
                .packetsAnalyzed(networkLogService.getTotalLogsCount())
                .vulnerabilitiesCount(vulnerabilityService.getTotalVulnerabilitiesCount())
                .systemsProtected(0L) // Can be calculated based on unique destination IPs
                .criticalAlerts(alertService.countCriticalUnresolvedAlerts())
                .totalUsers(0L) // To be implemented
                .build();
        return ResponseEntity.ok(stats);
    }
}

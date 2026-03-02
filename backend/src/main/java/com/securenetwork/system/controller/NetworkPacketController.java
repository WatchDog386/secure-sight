package com.securenetwork.system.controller;

import com.securenetwork.system.dto.NetworkLogDTO;
import com.securenetwork.system.entity.NetworkLog;
import com.securenetwork.system.service.NetworkLogService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;

@RestController
@RequestMapping("/api/packets")
@CrossOrigin(origins = {"http://localhost:3000", "http://localhost:5173", "http://127.0.0.1:5173"})
public class NetworkPacketController {

    @Autowired
    private NetworkLogService networkLogService;

    @GetMapping("/live")
    @PreAuthorize("hasAnyRole('ADMIN', 'ANALYST')")
    public ResponseEntity<Page<NetworkLogDTO>> getLivePackets(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size) {
        Pageable pageable = PageRequest.of(page, size);
        return ResponseEntity.ok(networkLogService.getAllLogs(pageable));
    }

    @GetMapping("/by-source/{sourceIp}")
    @PreAuthorize("hasAnyRole('ADMIN', 'ANALYST')")
    public ResponseEntity<List<NetworkLogDTO>> getPacketsBySourceIp(@PathVariable String sourceIp) {
        return ResponseEntity.ok(networkLogService.getLogsBySourceIp(sourceIp));
    }

    @GetMapping("/by-destination/{destinationIp}")
    @PreAuthorize("hasAnyRole('ADMIN', 'ANALYST')")
    public ResponseEntity<List<NetworkLogDTO>> getPacketsByDestinationIp(@PathVariable String destinationIp) {
        return ResponseEntity.ok(networkLogService.getLogsByDestinationIp(destinationIp));
    }

    @GetMapping("/by-protocol/{protocol}")
    @PreAuthorize("hasAnyRole('ADMIN', 'ANALYST')")
    public ResponseEntity<List<NetworkLogDTO>> getPacketsByProtocol(@PathVariable String protocol) {
        return ResponseEntity.ok(networkLogService.getLogsByProtocol(protocol));
    }

    @GetMapping("/abnormal-size")
    @PreAuthorize("hasAnyRole('ADMIN', 'ANALYST')")
    public ResponseEntity<List<NetworkLogDTO>> getAbnormalSizePackets(
            @RequestParam(defaultValue = "1500") Integer minSize) {
        return ResponseEntity.ok(networkLogService.getAbnormalSizePackets(minSize));
    }

    @GetMapping("/stats")
    @PreAuthorize("hasAnyRole('ADMIN', 'ANALYST')")
    public ResponseEntity<Long> getTotalPacketsCount() {
        return ResponseEntity.ok(networkLogService.getTotalLogsCount());
    }
}

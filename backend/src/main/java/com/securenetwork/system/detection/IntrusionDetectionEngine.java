package com.securenetwork.system.detection;

import com.securenetwork.system.entity.IntrusionEvent;
import com.securenetwork.system.entity.NetworkLog;
import com.securenetwork.system.entity.Blacklist;
import com.securenetwork.system.packet.NetworkPacket;
import com.securenetwork.system.repository.BlacklistRepository;
import com.securenetwork.system.service.IntrusionEventService;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.*;

/**
 * Intrusion Detection Engine
 * Applies rule-based detection to identify suspicious activities
 * 
 * Rules implemented:
 * RULE-1: Abnormal packet size (> 1500 bytes)
 * RULE-2: Repeated failed login attempts
 * RULE-3: Traffic to/from blacklisted IPs
 * RULE-4: Port scanning detection (multiple connections to different ports)
 * RULE-5: Suspicious protocol usage
 */
@Slf4j
@Service
public class IntrusionDetectionEngine {

    @Autowired
    private IntrusionEventService intrusionEventService;

    @Autowired
    private BlacklistRepository blacklistRepository;

    // Track failed login attempts per IP
    private Map<String, LoginAttemptTracker> loginAttemptMap = new HashMap<>();

    // Track port connections per source IP
    private Map<String, Set<Integer>> portConnectionMap = new HashMap<>();

    private static final int ABNORMAL_PACKET_SIZE = 1500;
    private static final int MAX_FAILED_LOGINS = 5;
    private static final int LOGIN_ATTEMPT_WINDOW_MS = 600000; // 10 minutes
    private static final int PORT_SCAN_THRESHOLD = 10; // Multiple ports in quick succession

    /**
     * RULE-1: Detect abnormal packet size
     */
    public void detectAbnormalPacketSize(NetworkPacket packet) {
        if (packet.getSize() != null && packet.getSize() > ABNORMAL_PACKET_SIZE) {
            createIntrusionEvent(
                "Abnormal Packet Size",
                IntrusionEvent.Severity.MEDIUM,
                "Packet size (" + packet.getSize() + " bytes) exceeds normal threshold of " + ABNORMAL_PACKET_SIZE,
                packet.getSourceIP(),
                packet.getDestinationIP(),
                "RULE-1"
            );
            log.warn("RULE-1: Abnormal packet size detected from {}: {} bytes", 
                packet.getSourceIP(), packet.getSize());
        }
    }

    /**
     * RULE-2: Detect repeated failed login attempts
     */
    public void detectFailedLoginAttempts(String sourceIp, boolean loginSuccess) {
        LoginAttemptTracker tracker = loginAttemptMap.computeIfAbsent(sourceIp, 
            k -> new LoginAttemptTracker());

        long currentTime = System.currentTimeMillis();

        // Clean old attempts outside the window
        tracker.attemptTimes.removeIf(time -> (currentTime - time) > LOGIN_ATTEMPT_WINDOW_MS);

        if (!loginSuccess) {
            tracker.attemptTimes.add(currentTime);
            tracker.failedAttempts++;
        } else {
            tracker.failedAttempts = 0;
            tracker.attemptTimes.clear();
        }

        if (tracker.failedAttempts >= MAX_FAILED_LOGINS) {
            createIntrusionEvent(
                "Brute Force Attempt",
                IntrusionEvent.Severity.CRITICAL,
                "Multiple failed login attempts detected: " + tracker.failedAttempts + " attempts",
                sourceIp,
                null,
                "RULE-2"
            );
            log.warn("RULE-2: Brute force attempt from {}: {} failed attempts", sourceIp, tracker.failedAttempts);
        }
    }

    /**
     * RULE-3: Detect traffic to/from blacklisted IPs
     */
    public void detectBlacklistedIpTraffic(NetworkPacket packet) {
        // Check source IP
        if (blacklistRepository.existsByIpAddress(packet.getSourceIp())) {
            Optional<Blacklist> blacklist = blacklistRepository.findByIpAddress(packet.getSourceIp());
            createIntrusionEvent(
                "Blacklisted IP Traffic",
                IntrusionEvent.Severity.CRITICAL,
                "Traffic from blacklisted IP. Reason: " + 
                    blacklist.map(Blacklist::getReason).orElse("Unknown"),
                packet.getSourceIp(),
                packet.getDestinationIp(),
                "RULE-3"
            );
            log.warn("RULE-3: Traffic from blacklisted IP: {}", packet.getSourceIp());
        }

        // Check destination IP
        if (blacklistRepository.existsByIpAddress(packet.getDestinationIp())) {
            Optional<Blacklist> blacklist = blacklistRepository.findByIpAddress(packet.getDestinationIp());
            createIntrusionEvent(
                "Blacklisted IP Traffic",
                IntrusionEvent.Severity.HIGH,
                "Traffic to blacklisted IP. Reason: " + 
                    blacklist.map(Blacklist::getReason).orElse("Unknown"),
                packet.getSourceIp(),
                packet.getDestinationIp(),
                "RULE-3"
            );
            log.warn("RULE-3: Traffic to blacklisted IP: {}", packet.getDestinationIp());
        }
    }

    /**
     * RULE-4: Detect port scanning activity
     */
    public void detectPortScanning(NetworkPacket packet) {
        if (packet.getDestinationPort() == null) {
            return;
        }

        Set<Integer> ports = portConnectionMap.computeIfAbsent(packet.getSourceIp(), k -> new HashSet<>());
        ports.add(packet.getDestinationPort());

        if (ports.size() >= PORT_SCAN_THRESHOLD) {
            createIntrusionEvent(
                "Port Scanning",
                IntrusionEvent.Severity.HIGH,
                "Port scan detected: " + ports.size() + " different ports accessed",
                packet.getSourceIp(),
                packet.getDestinationIp(),
                "RULE-4"
            );
            log.warn("RULE-4: Port scanning from {}: {} ports", packet.getSourceIp(), ports.size());
            
            // Reset tracking after alert
            ports.clear();
        }
    }

    /**
     * RULE-5: Detect suspicious protocol usage
     */
    public void detectSuspiciousProtocol(NetworkPacket packet) {
        String[] suspiciousProtocols = {"TELNET", "FTP"};
        
        for (String protocol : suspiciousProtocols) {
            if (packet.getProtocol() != null && packet.getProtocol().equalsIgnoreCase(protocol)) {
                createIntrusionEvent(
                    "Suspicious Protocol",
                    IntrusionEvent.Severity.HIGH,
                    "Use of suspicious/insecure protocol: " + protocol,
                    packet.getSourceIp(),
                    packet.getDestinationIp(),
                    "RULE-5"
                );
                log.warn("RULE-5: Suspicious protocol detected: {} from {} to {}", 
                    protocol, packet.getSourceIp(), packet.getDestinationIp());
            }
        }
    }

    /**
     * Apply all detection rules to a captured packet
     */
    public void analyzePacket(NetworkPacket packet) {
        try {
            detectAbnormalPacketSize(packet);
            detectBlacklistedIpTraffic(packet);
            detectPortScanning(packet);
            detectSuspiciousProtocol(packet);
        } catch (Exception e) {
            log.error("Error during packet analysis", e);
        }
    }

    /**
     * Analyze network log entity
     */
    public void analyzeNetworkLog(NetworkLog networkLog) {
        NetworkPacket packet = new NetworkPacket();
        packet.setSourceIP(networkLog.getSourceIp());
        packet.setDestinationIP(networkLog.getDestinationIp());
        packet.setProtocol(networkLog.getProtocol());
        packet.setSourcePort(networkLog.getSourcePort());
        packet.setDestinationPort(networkLog.getDestinationPort());
        packet.setSize(networkLog.getPacketSize());
        analyzePacket(packet);
    }

    /**
     * Helper method to create intrusion event
     */
    private void createIntrusionEvent(String eventType, IntrusionEvent.Severity severity,
                                       String description, String sourceIp, String destIp, String ruleId) {
        IntrusionEvent event = IntrusionEvent.builder()
                .eventType(eventType)
                .severity(severity)
                .description(description)
                .sourceIp(sourceIp)
                .destinationIp(destIp)
                .status(IntrusionEvent.EventStatus.DETECTED)
                .ruleId(ruleId)
                .timestamp(LocalDateTime.now())
                .build();
        
        try {
            intrusionEventService.createEvent(event);
        } catch (Exception e) {
            log.error("Failed to create intrusion event", e);
        }
    }

    /**
     * Inner class to track login attempts
     */
    private static class LoginAttemptTracker {
        List<Long> attemptTimes = new ArrayList<>();
        int failedAttempts = 0;
    }
}

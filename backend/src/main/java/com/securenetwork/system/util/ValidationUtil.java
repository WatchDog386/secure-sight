package com.securenetwork.system.util;

import java.util.UUID;
import java.util.regex.Pattern;

/**
 * Utility class for validation and common operations
 */
public class ValidationUtil {

    private static final Pattern EMAIL_PATTERN = 
        Pattern.compile("^[A-Za-z0-9+_.-]+@(.+)$");
    
    private static final Pattern IP_PATTERN = 
        Pattern.compile("^((25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\\.){3}(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)$");

    /**
     * Validate email format
     */
    public static boolean isValidEmail(String email) {
        if (email == null || email.isEmpty()) {
            return false;
        }
        return EMAIL_PATTERN.matcher(email).matches();
    }

    /**
     * Validate IPv4 address format
     */
    public static boolean isValidIpAddress(String ip) {
        if (ip == null || ip.isEmpty()) {
            return false;
        }
        return IP_PATTERN.matcher(ip).matches();
    }

    /**
     * Generate unique packet ID
     */
    public static String generatePacketId() {
        return UUID.randomUUID().toString();
    }

    /**
     * Validate port number (1-65535)
     */
    public static boolean isValidPort(Integer port) {
        return port != null && port >= 0 && port <= 65535;
    }

    /**
     * Validate packet size (positive integer)
     */
    public static boolean isValidPacketSize(Integer size) {
        return size != null && size > 0;
    }

    /**
     * Validate protocol name
     */
    public static boolean isValidProtocol(String protocol) {
        if (protocol == null || protocol.isEmpty()) {
            return false;
        }
        String[] validProtocols = {"TCP", "UDP", "ICMP", "DNS", "HTTP", "HTTPS", "SSH", "FTP", "TELNET", "SMTP", "POP3", "IMAP"};
        for (String valid : validProtocols) {
            if (valid.equalsIgnoreCase(protocol)) {
                return true;
            }
        }
        return false;
    }
}

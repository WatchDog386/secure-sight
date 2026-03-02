-- Intelligent Network Security Monitoring System Database Schema
-- Database: networkingsecurity_db

CREATE DATABASE IF NOT EXISTS networkingsecurity_db;
USE networkingsecurity_db;

-- Users Table
CREATE TABLE IF NOT EXISTS users (
    user_id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(100) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    role ENUM('ADMIN', 'ANALYST', 'USER') NOT NULL DEFAULT 'USER',
    email VARCHAR(150) NOT NULL UNIQUE,
    full_name VARCHAR(150),
    department VARCHAR(100),
    status ENUM('ACTIVE', 'INACTIVE', 'LOCKED') NOT NULL DEFAULT 'ACTIVE',
    failed_login_attempts INT DEFAULT 0,
    last_login_time TIMESTAMP NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_username (username),
    INDEX idx_role (role),
    INDEX idx_status (status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Network Logs Table
CREATE TABLE IF NOT EXISTS network_logs (
    log_id BIGINT AUTO_INCREMENT PRIMARY KEY,
    source_ip VARCHAR(45) NOT NULL,
    destination_ip VARCHAR(45) NOT NULL,
    protocol VARCHAR(50) NOT NULL,
    source_port INT,
    destination_port INT,
    packet_size INT,
    payload_data LONGBLOB,
    timestamp TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_source_ip (source_ip),
    INDEX idx_destination_ip (destination_ip),
    INDEX idx_protocol (protocol),
    INDEX idx_timestamp (timestamp)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Blacklist Table
CREATE TABLE IF NOT EXISTS blacklist (
    blacklist_id INT AUTO_INCREMENT PRIMARY KEY,
    ip_address VARCHAR(45) NOT NULL UNIQUE,
    reason VARCHAR(255),
    severity ENUM('LOW', 'MEDIUM', 'HIGH', 'CRITICAL') NOT NULL DEFAULT 'HIGH',
    added_by INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (added_by) REFERENCES users(user_id),
    INDEX idx_ip_address (ip_address),
    INDEX idx_severity (severity)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Intrusion Events Table
CREATE TABLE IF NOT EXISTS intrusion_events (
    event_id BIGINT AUTO_INCREMENT PRIMARY KEY,
    log_id BIGINT,
    event_type VARCHAR(100) NOT NULL,
    severity ENUM('LOW', 'MEDIUM', 'HIGH', 'CRITICAL') NOT NULL,
    description TEXT NOT NULL,
    source_ip VARCHAR(45) NOT NULL,
    destination_ip VARCHAR(45),
    status ENUM('DETECTED', 'INVESTIGATING', 'MITIGATED', 'RESOLVED') NOT NULL DEFAULT 'DETECTED',
    rule_id VARCHAR(50),
    timestamp TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (log_id) REFERENCES network_logs(log_id) ON DELETE SET NULL,
    INDEX idx_event_type (event_type),
    INDEX idx_severity (severity),
    INDEX idx_source_ip (source_ip),
    INDEX idx_status (status),
    INDEX idx_timestamp (timestamp)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Vulnerabilities Table
CREATE TABLE IF NOT EXISTS vulnerabilities (
    vulnerability_id INT AUTO_INCREMENT PRIMARY KEY,
    host_ip VARCHAR(45),
    cve_id VARCHAR(50),
    component_name VARCHAR(200) NOT NULL,
    description TEXT,
    risk_level ENUM('LOW', 'MEDIUM', 'HIGH', 'CRITICAL') NOT NULL,
    cvss_score DECIMAL(3, 1),
    status ENUM('OPEN', 'PATCHING', 'PATCHED', 'RESOLVED') NOT NULL DEFAULT 'OPEN',
    discovered_at TIMESTAMP NOT NULL,
    remediated_at TIMESTAMP NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_host_ip (host_ip),
    INDEX idx_risk_level (risk_level),
    INDEX idx_status (status),
    INDEX idx_cve_id (cve_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Alerts Table
CREATE TABLE IF NOT EXISTS alerts (
    alert_id BIGINT AUTO_INCREMENT PRIMARY KEY,
    event_id BIGINT,
    vulnerability_id INT,
    message TEXT NOT NULL,
    alert_type ENUM('INTRUSION', 'VULNERABILITY', 'SYSTEM', 'INFO') NOT NULL DEFAULT 'SYSTEM',
    severity ENUM('INFO', 'WARNING', 'CRITICAL') NOT NULL DEFAULT 'INFO',
    is_read BOOLEAN DEFAULT FALSE,
    resolved BOOLEAN DEFAULT FALSE,
    resolved_at TIMESTAMP NULL,
    timestamp TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (event_id) REFERENCES intrusion_events(event_id) ON DELETE SET NULL,
    FOREIGN KEY (vulnerability_id) REFERENCES vulnerabilities(vulnerability_id) ON DELETE SET NULL,
    INDEX idx_severity (severity),
    INDEX idx_alert_type (alert_type),
    INDEX idx_is_read (is_read),
    INDEX idx_timestamp (timestamp)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Insert default admin user
INSERT INTO users (username, password_hash, role, email, full_name, department, status)
VALUES ('admin', '$2a$10$slYQmyNdGzin7olVN3p5Be9DlH.PKZbv5H8KnzzVgXXbVxzy2QJOG', 'ADMIN', 'admin@secnet.io', 'Alex Chen', 'IT Security', 'ACTIVE');

-- Insert default analyst user
INSERT INTO users (username, password_hash, role, email, full_name, department, status)
VALUES ('analyst', '$2a$10$slYQmyNdGzin7olVN3p5Be9DlH.PKZbv5H8KnzzVgXXbVxzy2QJOG', 'ANALYST', 'analyst@secnet.io', 'Sarah Kim', 'SOC', 'ACTIVE');

-- Insert default normal user
INSERT INTO users (username, password_hash, role, email, full_name, department, status)
VALUES ('user', '$2a$10$slYQmyNdGzin7olVN3p5Be9DlH.PKZbv5H8KnzzVgXXbVxzy2QJOG', 'USER', 'user@secnet.io', 'James Lee', 'Engineering', 'ACTIVE');

-- Insert sample blacklist entries
INSERT INTO blacklist (ip_address, reason, severity, added_by)
VALUES 
    ('192.168.1.100', 'Known malware source', 'CRITICAL', 1),
    ('10.0.0.50', 'Compromised host', 'HIGH', 1),
    ('172.16.0.99', 'Brute force attempts', 'CRITICAL', 1);

-- Insert sample network logs
INSERT INTO network_logs (source_ip, destination_ip, protocol, source_port, destination_port, packet_size, timestamp)
VALUES
    ('192.168.1.45', '10.0.0.12', 'TCP', 54321, 443, 1024, NOW()),
    ('10.0.0.88', '172.16.0.1', 'UDP', 12345, 53, 512, NOW()),
    ('192.168.1.12', '10.0.0.55', 'TCP', 54322, 443, 2048, NOW());

-- Insert sample intrusion events
INSERT INTO intrusion_events (event_type, severity, description, source_ip, destination_ip, status, rule_id, timestamp)
VALUES
    ('SQL Injection Attempt', 'CRITICAL', 'Potential SQL injection detected in HTTP request', '172.16.0.99', '10.0.0.12', 'DETECTED', 'RULE-001', NOW()),
    ('Port Scanning', 'HIGH', 'Sequential port scan detected from source IP', '10.0.0.88', '10.0.0.0/24', 'MITIGATED', 'RULE-004', NOW()),
    ('Brute Force Attempt', 'HIGH', 'Multiple failed SSH login attempts detected', '192.168.1.200', '10.0.0.12', 'INVESTIGATING', 'RULE-002', NOW());

-- Insert sample vulnerabilities
INSERT INTO vulnerabilities (host_ip, cve_id, component_name, description, risk_level, cvss_score, status, discovered_at)
VALUES
    ('10.0.0.12', 'CVE-2026-1234', 'Apache 2.4.51', 'Remote code execution via crafted HTTP request', 'CRITICAL', 9.8, 'OPEN', NOW()),
    ('10.0.0.55', 'CVE-2026-5678', 'OpenSSL 3.0.2', 'Buffer overflow in TLS handshake', 'HIGH', 8.1, 'PATCHING', NOW());

-- Insert sample alerts
INSERT INTO alerts (message, alert_type, severity, timestamp)
VALUES
    ('Unusual outbound traffic detected on port 443', 'SYSTEM', 'WARNING', NOW()),
    ('Failed login attempts exceeded threshold (IP: 172.16.0.99)', 'INTRUSION', 'CRITICAL', NOW()),
    ('New vulnerability scan completed — 3 issues found', 'VULNERABILITY', 'WARNING', NOW());

-- Create indexes for performance
CREATE INDEX idx_network_logs_composite ON network_logs(source_ip, destination_ip, timestamp);
CREATE INDEX idx_events_composite ON intrusion_events(severity, status, timestamp);

COMMIT;

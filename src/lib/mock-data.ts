export const networkLogs = [
  { id: 1, timestamp: "2026-03-02 14:32:01", source: "192.168.1.45", dest: "10.0.0.12", protocol: "TCP", status: "allowed", bytes: 2048 },
  { id: 2, timestamp: "2026-03-02 14:32:05", source: "10.0.0.88", dest: "172.16.0.1", protocol: "UDP", status: "blocked", bytes: 512 },
  { id: 3, timestamp: "2026-03-02 14:32:12", source: "192.168.1.12", dest: "10.0.0.55", protocol: "HTTPS", status: "allowed", bytes: 4096 },
  { id: 4, timestamp: "2026-03-02 14:32:18", source: "172.16.0.99", dest: "10.0.0.12", protocol: "SSH", status: "flagged", bytes: 1024 },
  { id: 5, timestamp: "2026-03-02 14:32:25", source: "10.0.0.33", dest: "192.168.1.1", protocol: "DNS", status: "allowed", bytes: 256 },
  { id: 6, timestamp: "2026-03-02 14:32:30", source: "192.168.1.77", dest: "10.0.0.45", protocol: "FTP", status: "blocked", bytes: 8192 },
  { id: 7, timestamp: "2026-03-02 14:32:35", source: "10.0.0.15", dest: "192.168.1.100", protocol: "SMTP", status: "allowed", bytes: 3072 },
  { id: 8, timestamp: "2026-03-02 14:32:40", source: "172.16.0.50", dest: "10.0.0.22", protocol: "ICMP", status: "flagged", bytes: 128 },
];

export const intrusionEvents = [
  { id: 1, type: "SQL Injection", severity: "critical", source: "172.16.0.99", timestamp: "2026-03-02 13:45:00", status: "active", details: "Attempted SQL injection on /api/login endpoint" },
  { id: 2, type: "Port Scanning", severity: "high", source: "10.0.0.88", timestamp: "2026-03-02 12:30:00", status: "mitigated", details: "Sequential port scan detected on ports 1-1024" },
  { id: 3, type: "Brute Force", severity: "high", source: "192.168.1.200", timestamp: "2026-03-02 11:15:00", status: "active", details: "542 failed SSH login attempts in 10 minutes" },
  { id: 4, type: "DDoS Attempt", severity: "critical", source: "external", timestamp: "2026-03-02 10:00:00", status: "mitigated", details: "SYN flood detected, 50k+ requests/sec from multiple IPs" },
  { id: 5, type: "XSS Attack", severity: "medium", source: "192.168.1.150", timestamp: "2026-03-02 09:30:00", status: "investigating", details: "Stored XSS payload detected in comment field" },
  { id: 6, type: "Privilege Escalation", severity: "critical", source: "192.168.1.88", timestamp: "2026-03-02 08:45:00", status: "active", details: "Unauthorized admin API access attempt" },
  { id: 7, type: "Data Exfiltration", severity: "high", source: "10.0.0.44", timestamp: "2026-03-02 07:20:00", status: "investigating", details: "Unusual data transfer volume to external IP" },
];

export const vulnerabilities = [
  { id: 1, name: "CVE-2026-1234", component: "Apache 2.4.51", severity: "critical", cvss: 9.8, status: "open", description: "Remote code execution via crafted HTTP request" },
  { id: 2, name: "CVE-2026-5678", component: "OpenSSL 3.0.2", severity: "high", cvss: 8.1, status: "patching", description: "Buffer overflow in TLS handshake" },
  { id: 3, name: "CVE-2026-9012", component: "Node.js 18.x", severity: "medium", cvss: 6.5, status: "open", description: "Prototype pollution in JSON parsing" },
  { id: 4, name: "CVE-2026-3456", component: "nginx 1.21", severity: "low", cvss: 3.2, status: "resolved", description: "Information disclosure via error page" },
  { id: 5, name: "CVE-2026-7890", component: "PostgreSQL 15", severity: "high", cvss: 7.5, status: "open", description: "Authentication bypass in pg_hba.conf" },
  { id: 6, name: "CVE-2026-2345", component: "Redis 7.0", severity: "medium", cvss: 5.9, status: "patching", description: "Denial of service via malformed RESP commands" },
];

export const alerts = [
  { id: 1, message: "Unusual outbound traffic detected on port 443", level: "warning", time: "2 min ago", read: false },
  { id: 2, message: "Failed login attempts exceeded threshold (IP: 172.16.0.99)", level: "critical", time: "5 min ago", read: false },
  { id: 3, message: "Firewall rule updated successfully", level: "info", time: "12 min ago", read: true },
  { id: 4, message: "New vulnerability scan completed — 3 issues found", level: "warning", time: "25 min ago", read: false },
  { id: 5, message: "System backup completed successfully", level: "info", time: "1 hr ago", read: true },
  { id: 6, message: "SSL certificate expiring in 7 days for api.secnet.io", level: "warning", time: "2 hr ago", read: true },
  { id: 7, message: "Malware signature database updated", level: "info", time: "3 hr ago", read: true },
  { id: 8, message: "Unauthorized access attempt on admin panel", level: "critical", time: "4 hr ago", read: false },
];

export const trafficData = [
  { time: "00:00", inbound: 120, outbound: 80, threats: 2 },
  { time: "02:00", inbound: 80, outbound: 55, threats: 1 },
  { time: "04:00", inbound: 60, outbound: 40, threats: 0 },
  { time: "06:00", inbound: 100, outbound: 70, threats: 1 },
  { time: "08:00", inbound: 200, outbound: 150, threats: 5 },
  { time: "10:00", inbound: 280, outbound: 200, threats: 3 },
  { time: "12:00", inbound: 350, outbound: 280, threats: 8 },
  { time: "14:00", inbound: 320, outbound: 240, threats: 6 },
  { time: "16:00", inbound: 300, outbound: 220, threats: 3 },
  { time: "18:00", inbound: 220, outbound: 170, threats: 2 },
  { time: "20:00", inbound: 180, outbound: 120, threats: 1 },
  { time: "22:00", inbound: 140, outbound: 95, threats: 2 },
  { time: "Now", inbound: 250, outbound: 190, threats: 4 },
];

export const users = [
  { id: 1, name: "Alex Chen", role: "admin", email: "admin@secnet.io", lastLogin: "2026-03-02 14:00", status: "active", department: "IT Security" },
  { id: 2, name: "Sarah Kim", role: "analyst", email: "analyst@secnet.io", lastLogin: "2026-03-02 13:45", status: "active", department: "SOC" },
  { id: 3, name: "James Lee", role: "user", email: "user@secnet.io", lastLogin: "2026-03-02 10:30", status: "active", department: "Engineering" },
  { id: 4, name: "Maya Patel", role: "analyst", email: "maya@secnet.io", lastLogin: "2026-03-01 22:15", status: "inactive", department: "SOC" },
  { id: 5, name: "Tom Wilson", role: "user", email: "tom@secnet.io", lastLogin: "2026-02-28 08:00", status: "locked", department: "Marketing" },
  { id: 6, name: "Lisa Wang", role: "admin", email: "lisa@secnet.io", lastLogin: "2026-03-02 12:00", status: "active", department: "IT Security" },
  { id: 7, name: "David Brown", role: "user", email: "david@secnet.io", lastLogin: "2026-03-01 16:30", status: "active", department: "Finance" },
];

export const systemConfig = [
  { id: 1, name: "Firewall Rules", value: "2,847 active rules", status: "active", lastUpdated: "2026-03-02 13:00" },
  { id: 2, name: "IDS/IPS Engine", value: "Snort 3.1.72", status: "active", lastUpdated: "2026-03-01 22:00" },
  { id: 3, name: "VPN Gateway", value: "WireGuard", status: "active", lastUpdated: "2026-02-28 10:00" },
  { id: 4, name: "DNS Filtering", value: "1,204 blocked domains", status: "active", lastUpdated: "2026-03-02 08:00" },
  { id: 5, name: "SSL Inspection", value: "Enabled (TLS 1.3)", status: "warning", lastUpdated: "2026-03-02 06:00" },
  { id: 6, name: "Log Retention", value: "90 days", status: "active", lastUpdated: "2026-02-15 12:00" },
];

export const threatDistribution = [
  { name: "SQL Injection", value: 28, color: "hsl(0, 80%, 55%)" },
  { name: "DDoS", value: 22, color: "hsl(40, 95%, 55%)" },
  { name: "Brute Force", value: 18, color: "hsl(180, 100%, 50%)" },
  { name: "XSS", value: 15, color: "hsl(160, 100%, 40%)" },
  { name: "Port Scan", value: 12, color: "hsl(280, 60%, 55%)" },
  { name: "Other", value: 5, color: "hsl(210, 20%, 55%)" },
];

export const protocolDistribution = [
  { name: "HTTPS", value: 45 },
  { name: "HTTP", value: 15 },
  { name: "SSH", value: 12 },
  { name: "DNS", value: 10 },
  { name: "FTP", value: 8 },
  { name: "SMTP", value: 5 },
  { name: "Other", value: 5 },
];

export const userActivity = [
  { date: "Mon", logins: 3, requests: 45, alerts: 1 },
  { date: "Tue", logins: 2, requests: 38, alerts: 0 },
  { date: "Wed", logins: 4, requests: 62, alerts: 2 },
  { date: "Thu", logins: 1, requests: 28, alerts: 0 },
  { date: "Fri", logins: 3, requests: 51, alerts: 1 },
  { date: "Sat", logins: 0, requests: 5, alerts: 0 },
  { date: "Sun", logins: 1, requests: 12, alerts: 0 },
];

export const personalDevices = [
  { id: 1, name: "MacBook Pro — Chrome", ip: "192.168.1.45", lastSeen: "Active now", status: "current" },
  { id: 2, name: "iPhone 15 — Safari", ip: "192.168.1.46", lastSeen: "1 hr ago", status: "trusted" },
  { id: 3, name: "Windows PC — Edge", ip: "192.168.1.102", lastSeen: "2 days ago", status: "trusted" },
  { id: 4, name: "Unknown Device — Firefox", ip: "10.0.0.200", lastSeen: "5 days ago", status: "suspicious" },
];

export const securityScore = {
  overall: 78,
  categories: [
    { name: "Network", score: 85 },
    { name: "Endpoints", score: 72 },
    { name: "Identity", score: 90 },
    { name: "Data", score: 65 },
    { name: "Application", score: 78 },
  ],
};

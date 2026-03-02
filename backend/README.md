# Backend Setup and Deployment Guide

## Project Overview
**Intelligent Network Security Monitoring System** - A real-time cybersecurity monitoring platform with packet capture, intrusion detection, and vulnerability scanning capabilities.

## Technology Stack
- **Framework**: Spring Boot 3.2.0
- **Java Version**: 17
- **Database**: MySQL 8.0+
- **Packet Capture**: Pcap4J 2.0.0-alpha
- **Authentication**: Spring Security + JWT
- **Build Tool**: Maven

## Database Setup

### Prerequisites
1. MySQL Server 8.0 or higher installed and running
2. Access to MySQL with root privileges

### Database Configuration

**Connection Details:**
- **Host**: localhost:3306
- **Database**: networkingsecurity_db
- **Username**: root
- **Password**: pw:123@Db!2026

### Create Database

```bash
# Connect to MySQL
mysql -u root -p

# Execute schema script
USE mysql;
SOURCE backend/src/main/resources/schema.sql;

# Verify database creation
SHOW DATABASES;
USE networkingsecurity_db;
SHOW TABLES;
```

### Default Users
The schema automatically creates three default users:

1. **Admin User**
   - Username: `admin`
   - Password: `password` (hashed with BCrypt)
   - Role: ADMIN

2. **Analyst User**
   - Username: `analyst`
   - Password: `password` (hashed with BCrypt)
   - Role: ANALYST

3. **Normal User**
   - Username: `user`
   - Password: `password` (hashed with BCrypt)
   - Role: USER

> Note: Change default passwords in production!

## Project Structure

```
backend/
├── pom.xml                          # Maven configuration
├── src/
│   ├── main/
│   │   ├── java/com/securenetwork/system/
│   │   │   ├── IntelligentNetworkSecurityMonitoringApplication.java  # Main app
│   │   │   ├── config/              # Configuration classes
│   │   │   │   ├── SecurityConfig.java
│   │   │   │   └── CustomUserDetailsService.java
│   │   │   ├── controller/          # REST API Controllers
│   │   │   │   ├── AuthController.java
│   │   │   │   ├── NetworkPacketController.java
│   │   │   │   ├── IntrusionEventController.java
│   │   │   │   ├── AlertController.java
│   │   │   │   ├── VulnerabilityController.java
│   │   │   │   └── DashboardController.java
│   │   │   ├── entity/              # JPA Entity classes
│   │   │   │   ├── User.java
│   │   │   │   ├── NetworkLog.java
│   │   │   │   ├── IntrusionEvent.java
│   │   │   │   ├── Vulnerability.java
│   │   │   │   ├── Alert.java
│   │   │   │   └── Blacklist.java
│   │   │   ├── repository/          # Spring Data JPA Repositories
│   │   │   │   ├── UserRepository.java
│   │   │   │   ├── NetworkLogRepository.java
│   │   │   │   ├── IntrusionEventRepository.java
│   │   │   │   ├── AlertRepository.java
│   │   │   │   ├── VulnerabilityRepository.java
│   │   │   │   └── BlacklistRepository.java
│   │   │   ├── service/             # Business Logic Services
│   │   │   │   ├── AuthService.java
│   │   │   │   ├── NetworkLogService.java
│   │   │   │   ├── IntrusionEventService.java
│   │   │   │   ├── AlertService.java
│   │   │   │   └── VulnerabilityService.java
│   │   │   ├── security/            # Security Configuration
│   │   │   │   ├── JwtService.java
│   │   │   │   └── JwtAuthenticationFilter.java
│   │   │   ├── packet/              # Packet Capture Module
│   │   │   │   ├── NetworkPacket.java
│   │   │   │   └── PacketCaptureService.java
│   │   │   ├── detection/           # Intrusion Detection Engine
│   │   │   │   └── IntrusionDetectionEngine.java
│   │   │   ├── dto/                 # Data Transfer Objects
│   │   │   │   ├── LoginRequest.java
│   │   │   │   ├── LoginResponse.java
│   │   │   │   ├── NetworkLogDTO.java
│   │   │   │   ├── IntrusionEventDTO.java
│   │   │   │   ├── AlertDTO.java
│   │   │   │   └── DashboardStatsDTO.java
│   │   │   └── util/                # Utility classes (future)
│   │   └── resources/
│   │       ├── application.properties
│   │       └── schema.sql
│   └── test/
│       └── Java files for testing
└── README.md
```

## Building the Project

### Prerequisites
- Java 17+ installed
- Maven 3.6+ installed
- MySQL Server running

### Build Steps

```bash
# Navigate to backend directory
cd backend

# Clean and build
mvn clean install

# Run the application
mvn spring-boot:run

# Or using Java directly
java -jar target/intelligent-network-security-monitoring-1.0.0.jar
```

## API Endpoints

### Authentication
```
POST /api/auth/login
  - Request body: { "username": "admin", "password": "password" }
  - Returns: JWT token and user details

POST /api/auth/logout
  - Logs out the user
```

### Network Packets
```
GET /api/packets/live?page=0&size=20
  - Get live captured packets (paginated)

GET /api/packets/by-source/{sourceIp}
  - Get packets from specific source IP

GET /api/packets/by-destination/{destinationIp}
  - Get packets to specific destination IP

GET /api/packets/by-protocol/{protocol}
  - Get packets of specific protocol (TCP, UDP, etc.)

GET /api/packets/abnormal-size?minSize=1500
  - Get packets with size exceeding threshold

GET /api/packets/stats
  - Get total packet count
```

### Intrusion Events
```
POST /api/intrusions
  - Create new intrusion event

GET /api/intrusions?page=0&size=20
  - Get all intrusion events (paginated)

GET /api/intrusions/critical
  - Get critical active intrusion events

GET /api/intrusions/by-type/{eventType}
  - Get events by type (SQL Injection, Port Scanning, etc.)

GET /api/intrusions/by-severity/{severity}
  - Get events by severity (LOW, MEDIUM, HIGH, CRITICAL)

GET /api/intrusions/by-source/{sourceIp}
  - Get events from specific source IP

PUT /api/intrusions/{eventId}/status?status=MITIGATED
  - Update intrusion event status

GET /api/intrusions/stats
  - Get total intrusion events count
```

### Alerts
```
GET /api/alerts?page=0&size=20
  - Get all alerts (paginated)

GET /api/alerts/unread
  - Get unread alerts

GET /api/alerts/unresolved
  - Get unresolved alerts

GET /api/alerts/critical
  - Get critical severity alerts

PUT /api/alerts/{alertId}/read
  - Mark alert as read

PUT /api/alerts/{alertId}/resolve
  - Mark alert as resolved

GET /api/alerts/stats
  - Get total alerts count
```

### Vulnerabilities
```
POST /api/vulnerabilities/scan
  - Start vulnerability scan

GET /api/vulnerabilities?page=0&size=20
  - Get all vulnerabilities (paginated)

GET /api/vulnerabilities/critical
  - Get critical open vulnerabilities

GET /api/vulnerabilities/by-host/{hostIp}
  - Get vulnerabilities for specific host

GET /api/vulnerabilities/by-risk-level/{riskLevel}
  - Get vulnerabilities by risk level

PUT /api/vulnerabilities/{vulnerabilityId}/status?status=PATCHED
  - Update vulnerability status

GET /api/vulnerabilities/stats
  - Get total vulnerabilities count
```

### Dashboard
```
GET /api/dashboard/stats
  - Get dashboard statistics (threats, packets, vulnerabilities, alerts)
```

## Authentication Flow

1. **User Login**
   - POST to `/api/auth/login` with username and password
   - Server validates credentials and generates JWT token
   - Client stores JWT in local storage or session

2. **API Requests**
   - Include JWT in `Authorization` header: `Bearer <token>`
   - Server validates token and extracts user information
   - Request is processed based on user role

3. **Role-Based Access Control**
   - **ADMIN**: Full access to all endpoints
   - **ANALYST**: Access to packets, intrusions, vulnerabilities, alerts
   - **USER**: Access to dashboard and alerts only

## Intrusion Detection Rules

### RULE-1: Abnormal Packet Size
- **Trigger**: Packets > 1500 bytes
- **Severity**: MEDIUM
- **Action**: Log event and create alert

### RULE-2: Brute Force Detection
- **Trigger**: 5+ failed login attempts within 10 minutes
- **Severity**: CRITICAL
- **Action**: Create high-priority alert and lock account

### RULE-3: Blacklist Enforcement
- **Trigger**: Traffic to/from blacklisted IPs
- **Severity**: CRITICAL (source) / HIGH (destination)
- **Action**: Create alert and log event

### RULE-4: Port Scanning Detection
- **Trigger**: 10+ different ports accessed from single source
- **Severity**: HIGH
- **Action**: Create alert and reset tracking

### RULE-5: Suspicious Protocol Usage
- **Trigger**: Use of TELNET, FTP, or other insecure protocols
- **Severity**: HIGH
- **Action**: Create alert immediately

## Packet Capture Setup

### Enable Packet Capture
In `application.properties`:
```properties
app.packet-capture.enabled=true
app.packet-capture.interface=eth0
```

### Requirements
- **Linux/Unix**: libpcap library installed
- **Windows**: WinPcap or Npcap installed
- **macOS**: libpcap (included by default)

### Installation

**Ubuntu/Debian:**
```bash
sudo apt-get install libpcap-dev
```

**CentOS/RHEL:**
```bash
sudo yum install libpcap-devel
```

**macOS:**
```bash
brew install libpcap
```

## Deployment

### Docker Deployment (Optional)

Create a Dockerfile:
```dockerfile
FROM openjdk:17-jdk-slim
WORKDIR /app
COPY target/intelligent-network-security-monitoring-1.0.0.jar app.jar
EXPOSE 8080
ENTRYPOINT ["java", "-jar", "app.jar"]
```

Build and run:
```bash
docker build -t security-monitoring:1.0 .
docker run -p 8080:8080 -e SPRING_DATASOURCE_URL=jdbc:mysql://host.docker.internal:3306/networkingsecurity_db security-monitoring:1.0
```

### Production Checklist

- [ ] Update JWT secret key in `application.properties`
- [ ] Change default user passwords
- [ ] Configure database backups
- [ ] Enable HTTPS/SSL
- [ ] Configure firewall rules
- [ ] Setup monitoring and logging
- [ ] Enable audit trails
- [ ] Configure email alerts
- [ ] Setup automated vulnerability scans
- [ ] Document API endpoints
- [ ] Setup API rate limiting

## Performance Optimization

1. **Database Indexing**: Already configured in schema.sql
2. **Connection Pooling**: HikariCP configured in application.properties
3. **Batch Processing**: Hibernate batch settings enabled
4. **Caching**: Can be added with Spring Cache abstraction

## Security Considerations

1. **JWT Security**:
   - Use strong secret key (32+ characters)
   - Set appropriate expiration time
   - Use HTTPS in production

2. **Database Security**:
   - Change default credentials
   - Use encryption for sensitive data
   - Implement row-level security

3. **API Security**:
   - Enable CORS only for trusted origins
   - Implement rate limiting
   - Use HTTPS only
   - Validate all inputs

## Troubleshooting

### Database Connection Issues
```
Error: Access denied for user 'root'@'localhost'
Solution: Verify MySQL is running and credentials are correct
```

### Port Already in Use
```
Error: Address already in use
Solution: Change server.port in application.properties or kill existing process
```

### Permission Denied (Packet Capture)
```
Error: Permission denied
Solution: Run with sudo or add user to pcap group (Linux)
```

## Future Enhancements

1. **Machine Learning**: Implement anomaly detection models
2. **Real-time Streaming**: Add Kafka for event streaming
3. **Advanced Analytics**: Implement advanced threat hunting
4. **Compliance**: Add GDPR/HIPAA compliance features
5. **Mobile App**: Develop mobile application
6. **Multi-tenant**: Support for multiple organizations
7. **Blockchain**: Add blockchain for audit trails
8. **AI/ML Models**: Integrate predictive analytics

## Support and Documentation

For detailed API documentation, generate Swagger UI:
- The application provides Swagger documentation at: `/swagger-ui.html`

## License

Proprietary - Secure Network Monitoring System

## Contact

For support and inquiries, contact the development team.

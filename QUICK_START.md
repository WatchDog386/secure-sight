# Quick Start Guide

## 🚀 Quick Start (5 Minutes)

### Prerequisites
- Java 17+
- Maven 3.6+
- MySQL 8.0+
- Node.js 16+ (for frontend)

### Backend Setup

1. **Navigate to backend**
   ```bash
   cd backend
   ```

2. **Setup MySQL Database**
   ```bash
   mysql -u root -p < src/main/resources/schema.sql
   ```
   When prompted, enter password: `pw:123@Db!2026`

3. **Build & Run**
   ```bash
   mvn clean install
   mvn spring-boot:run
   ```
   
   Backend runs at: `http://localhost:8080`

### Frontend Setup

1. **Install dependencies**
   ```bash
   npm install
   # or
   bun install
   ```

2. **Start dev server**
   ```bash
   npm run dev
   # or
   bun dev
   ```
   
   Frontend runs at: `http://localhost:5173`

### Test Login

Use any of these default credentials:
- **Admin**: admin / password
- **Analyst**: analyst / password
- **User**: user / password

---

## 📊 Default Database Credentials

- **Host**: localhost:3306
- **Database**: networkingsecurity_db
- **Username**: root
- **Password**: pw:123@Db!2026

---

## 🔑 Key API Endpoints

### Authentication
- `POST /api/auth/login` - Login endpoint

### Packets
- `GET /api/packets/live` - Real-time packets
- `GET /api/packets/abnormal-size` - Abnormal size packets

### Intrusions
- `GET /api/intrusions` - All intrusion events
- `GET /api/intrusions/critical` - Critical events

### Alerts
- `GET /api/alerts` - All alerts
- `GET /api/alerts/unread` - Unread alerts

### Vulnerabilities
- `GET /api/vulnerabilities` - All vulnerabilities
- `GET /api/vulnerabilities/critical` - Critical vulnerabilities

### Dashboard
- `GET /api/dashboard/stats` - Dashboard statistics

---

## 📁 Project Structure

```
secure-sight-main/
├── backend/              # Spring Boot application
│   ├── src/
│   ├── pom.xml
│   └── README.md
├── src/                  # Frontend React/Vite
│   ├── components/
│   ├── pages/
│   └── App.tsx
├── package.json
└── vite.config.ts
```

---

## 🔧 Configuration

### Backend (application.properties)
Located at: `backend/src/main/resources/application.properties`

Key settings:
- `server.port=8080` - Server port
- `spring.datasource.url` - Database URL
- `app.jwt.secret` - JWT secret key
- `app.jwt.expiration` - Token expiration (ms)

### Frontend
Update API URL in auth-context.tsx if backend is on different URL.

---

## 🐛 Troubleshooting

### Port 8080 Already in Use
```bash
# Find process using port 8080
lsof -i :8080

# Kill process (Linux/Mac)
kill -9 <PID>

# Or change port in application.properties
server.port=8081
```

### MySQL Connection Error
```
Error: Access denied for user 'root'@'localhost'
```
- Verify MySQL is running
- Check credentials in application.properties
- Run schema setup again

### Node Modules Issues
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

---

## 📝 Available Scripts

### Backend
```bash
mvn clean          # Clean build files
mvn compile        # Compile code
mvn test          # Run tests
mvn package       # Package JAR
mvn spring-boot:run  # Run application
```

### Frontend
```bash
npm run dev       # Development server
npm run build     # Production build
npm run preview   # Preview build
npm run lint      # Run linter
npm run test      # Run tests
```

---

## 🔐 Security Notes

1. **Change Default Passwords**: Update user passwords in production
2. **JWT Secret**: Change `app.jwt.secret` in application.properties
3. **Database Password**: Never commit real passwords
4. **CORS**: Configure for production origins only
5. **HTTPS**: Enable SSL/TLS in production

---

## 📚 Additional Resources

- [Spring Boot Documentation](https://spring.io/projects/spring-boot)
- [Vite Documentation](https://vitejs.dev/)
- [React Documentation](https://react.dev/)
- [MySQL Documentation](https://dev.mysql.com/doc/)
- [Pcap4J Documentation](https://www.pcap4j.org/)

---

## 🤝 Support

For issues and questions:
1. Check logs in backend console
2. Review React console for frontend errors
3. Check MySQL connection settings
4. Verify file permissions on schema.sql

---

Last Updated: March 2, 2026

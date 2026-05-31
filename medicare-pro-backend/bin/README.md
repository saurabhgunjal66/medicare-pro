# 🏥 MediCare Pro — Java Spring Boot Backend

Complete REST API backend for the MediCare Pro React frontend.  
Built with **Spring Boot 3.2 + Spring Security + JWT + MySQL + JPA/Hibernate**.

---

## 📁 Project Structure

```
medicare-pro-backend/
├── pom.xml
├── database-setup.sql
└── src/main/
    ├── resources/
    │   └── application.properties          ← DB credentials & JWT secret
    └── java/com/medicare/pro/
        ├── MedicareProApplication.java      ← Main class (run this)
        ├── config/
        │   └── SecurityConfig.java         ← CORS + JWT filter chain
        ├── security/
        │   ├── JwtUtil.java                ← Token generate/validate
        │   └── JwtAuthFilter.java          ← Request filter
        ├── entity/
        │   ├── User.java
        │   ├── Doctor.java
        │   └── Appointment.java
        ├── repository/
        │   ├── UserRepository.java
        │   ├── DoctorRepository.java
        │   └── AppointmentRepository.java
        ├── service/
        │   ├── UserService.java
        │   ├── DoctorService.java
        │   └── AppointmentService.java
        ├── controller/
        │   ├── UserController.java
        │   ├── DoctorController.java
        │   └── AppointmentController.java
        ├── dto/
        │   ├── ApiResponse.java
        │   └── Dtos.java
        └── exception/
            └── GlobalExceptionHandler.java
```

---

## ⚙️ Prerequisites

| Tool | Version |
|------|---------|
| Java JDK | **17** or higher |
| Maven | 3.8+ (or use Eclipse's built-in) |
| MySQL | 8.0+ |
| Eclipse IDE | 2023-09 or newer (with Spring Tools 4) |

---

## 🗄️ Step 1 — MySQL Database Setup

Open MySQL Workbench or MySQL command line and run:

```sql
CREATE DATABASE medicare_pro CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

That's it! Hibernate will auto-create all tables (`users`, `doctors`, `appointments`)  
on first startup because of `spring.jpa.hibernate.ddl-auto=update`.

---

## 🔧 Step 2 — Configure application.properties

Open `src/main/resources/application.properties` and set your MySQL credentials:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/medicare_pro?useSSL=false&serverTimezone=UTC&allowPublicKeyRetrieval=true
spring.datasource.username=root
spring.datasource.password=YOUR_MYSQL_PASSWORD_HERE
```

> ⚠️ Replace `YOUR_MYSQL_PASSWORD_HERE` with your actual MySQL root password.

---

## 🚀 Step 3 — Import & Run in Eclipse

### Import as Maven Project
1. Open Eclipse → **File → Import → Maven → Existing Maven Projects**
2. Browse to the `medicare-pro-backend` folder → Finish
3. Wait for Maven to download all dependencies (first time ~2 min)

### Run the Application
- Right-click `MedicareProApplication.java`
- **Run As → Java Application**
- Console should show:  
  `✅  MediCare Pro Backend started on http://localhost:8080`

### Alternative: Run with Maven
```bash
mvn spring-boot:run
```

---

## 🌐 Step 4 — Start the Frontend

The React frontend (Vite) proxies `/api` → `http://localhost:8080`.

```bash
cd medicare-pro
npm install
npm run dev
```

Open `http://localhost:5173` in your browser.

---

## 🔗 All API Endpoints

### 👤 Patient / User

| Method | URL | Auth | Description |
|--------|-----|------|-------------|
| POST | `/api/v1/user/register` | No | Register patient |
| POST | `/api/v1/user/login` | No | Login → returns JWT |
| GET | `/api/v1/user/profile` | Bearer token | Get own profile |

### 🩺 Doctor — Public

| Method | URL | Auth | Description |
|--------|-----|------|-------------|
| POST | `/api/v1/doctor/register` | No | Register doctor |
| POST | `/api/v1/doctor/login` | No | Login → returns JWT |
| GET | `/api/v1/doctor/all` | Bearer token | List all approved doctors |
| GET | `/api/v1/doctor/{id}` | Bearer token | Get single doctor |

### 🩺 Doctor — Protected

| Method | URL | Auth | Description |
|--------|-----|------|-------------|
| GET | `/api/v1/doctor/doctor-info/profile` | Bearer doctorToken | Own profile |
| GET | `/api/v1/doctor/doctor-info/appointments` | Bearer doctorToken | All appointments |
| POST | `/api/v1/doctor/doctor-info/update-status` | Bearer doctorToken | Approve/Reject |

### 📅 Appointments

| Method | URL | Auth | Description |
|--------|-----|------|-------------|
| POST | `/api/v1/appointment/book` | Bearer token | Book appointment |
| GET | `/api/v1/appointment/my-appointments` | Bearer token | Patient's appointments |

---

## 📝 Request / Response Examples

### Register Patient
```json
POST /api/v1/user/register
{
  "name": "Rahul Sharma",
  "email": "rahul@example.com",
  "password": "password123"
}
```

### Register Doctor
```json
POST /api/v1/doctor/register
{
  "name": "Amit Verma",
  "email": "doctor@example.com",
  "password": "doctor123",
  "phone": "9876543210",
  "specialization": "Cardiologist",
  "experience": 10,
  "feesPerConsultation": 500,
  "address": "Apollo Hospital, Pune",
  "timingStart": "09:00",
  "timingEnd": "17:00"
}
```

### Book Appointment
```json
POST /api/v1/appointment/book
Authorization: Bearer <patient_token>
{
  "doctorId": 1,
  "date": "2026-06-15",
  "time": "10:30"
}
```

### Update Appointment Status (Doctor)
```json
POST /api/v1/doctor/doctor-info/update-status
Authorization: Bearer <doctor_token>
{
  "appointmentId": 1,
  "status": "approved"
}
```

---

## ❓ Troubleshooting

| Error | Fix |
|-------|-----|
| `Access denied for user 'root'@'localhost'` | Wrong MySQL password in `application.properties` |
| `Unknown database 'medicare_pro'` | Run `CREATE DATABASE medicare_pro;` in MySQL |
| `Port 8080 already in use` | Change `server.port=8081` in `application.properties` and update `vite.config.js` proxy target |
| CORS error in browser | Make sure backend is running on port 8080 |
| `java.lang.ClassNotFoundException` | Right-click project → Maven → Update Project |

---

## 🔒 JWT Details

- Patient token stored in `localStorage` as `token`
- Doctor token stored in `localStorage` as `doctorToken`
- Token payload includes: `sub` (userId/doctorId), `role` (USER or DOCTOR)
- Expiry: **24 hours** (configurable in `application.properties`)

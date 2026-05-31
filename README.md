<div align="center">

# 🏥 MediCare Pro

### Full-Stack Doctor Appointment Booking System

[![React](https://img.shields.io/badge/React-18.2-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://reactjs.org/)
[![Spring Boot](https://img.shields.io/badge/Spring_Boot-3.2.5-6DB33F?style=for-the-badge&logo=springboot&logoColor=white)](https://spring.io/projects/spring-boot)
[![MySQL](https://img.shields.io/badge/MySQL-8.0-4479A1?style=for-the-badge&logo=mysql&logoColor=white)](https://www.mysql.com/)
[![JWT](https://img.shields.io/badge/JWT-Auth-000000?style=for-the-badge&logo=jsonwebtokens&logoColor=white)](https://jwt.io/)
[![Vite](https://img.shields.io/badge/Vite-5.2-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)

<br/>

> A modern, full-stack web application that connects patients with doctors.  
> Patients can book appointments, doctors can manage and approve requests — all in one place.

<br/>

![MediCare Pro Banner](https://img.shields.io/badge/Status-Live-brightgreen?style=for-the-badge)
![License](https://img.shields.io/badge/License-MIT-blue?style=for-the-badge)

</div>

---

## 📸 Screenshots

| Patient Dashboard | Doctor Portal | Appointments |
|:-:|:-:|:-:|
| Book appointments with verified doctors | Manage your patient appointments | Track all appointment statuses |

---

## ✨ Features

### 👤 Patient Side
- 🔐 Secure register & login with JWT
- 🔍 Browse all available doctors
- 📅 Book appointments with date & time
- 📋 View all your appointments with status
- ✅ Track pending / approved / rejected status

### 🩺 Doctor Side
- 🔐 Separate doctor register & login portal
- 📊 Dashboard with live stats (total, pending, approved, rejected)
- 📋 View all patient appointment requests
- ✅ Approve or reject appointments
- 👤 Professional profile management

---

## 🛠️ Tech Stack

### Frontend
| Technology | Version | Purpose |
|-----------|---------|---------|
| React | 18.2 | UI Framework |
| Vite | 5.2 | Build Tool |
| React Router DOM | 6.22 | Client-side Routing |
| Axios | 1.6 | HTTP Client |
| CSS3 | — | Custom Styling |

### Backend
| Technology | Version | Purpose |
|-----------|---------|---------|
| Java | 17+ | Programming Language |
| Spring Boot | 3.2.5 | Backend Framework |
| Spring Security | 6.2 | Authentication & Authorization |
| Spring Data JPA | — | ORM / Database Layer |
| Hibernate | 6.4 | JPA Implementation |
| JWT (jjwt) | 0.11.5 | Token-based Auth |
| MySQL | 8.0 | Relational Database |
| Maven | 3.8+ | Build Tool |

---

## 📁 Project Structure

```
medicare-pro/
│
├── 📂 medicare-pro-frontend/          # React + Vite Frontend
│   ├── public/
│   └── src/
│       ├── components/
│       │   ├── Navbar.jsx
│       │   └── DoctorNavbar.jsx
│       ├── pages/
│       │   ├── HomePage.jsx
│       │   ├── Login.jsx
│       │   ├── Register.jsx
│       │   ├── Dashboard.jsx
│       │   ├── Doctors.jsx
│       │   ├── BookAppointment.jsx
│       │   └── doctor/
│       │       ├── DoctorLogin.jsx
│       │       ├── DoctorRegister.jsx
│       │       ├── DoctorDashboard.jsx
│       │       ├── DoctorAppointments.jsx
│       │       └── DoctorProfile.jsx
│       └── App.jsx
│
└── 📂 medicare-pro-backend/           # Spring Boot Backend
    └── src/main/java/com/medicare/pro/
        ├── controller/
        │   ├── UserController.java
        │   ├── DoctorController.java
        │   └── AppointmentController.java
        ├── service/
        │   ├── UserService.java
        │   ├── DoctorService.java
        │   └── AppointmentService.java
        ├── entity/
        │   ├── User.java
        │   ├── Doctor.java
        │   └── Appointment.java
        ├── repository/
        ├── security/
        │   ├── JwtUtil.java
        │   └── JwtAuthFilter.java
        ├── config/
        │   └── SecurityConfig.java
        └── MedicareProApplication.java
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- Java JDK 17+
- MySQL 8.0+
- Maven 3.8+
- Eclipse IDE (or IntelliJ IDEA)

---

### 🗄️ 1. Database Setup

Open MySQL Workbench or terminal and run:

```sql
CREATE DATABASE medicare_pro
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;
```

> ✅ Tables are auto-created by Hibernate on first run.

---

### ⚙️ 2. Backend Setup

```bash
cd medicare-pro-backend
```

Edit `src/main/resources/application.properties`:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/medicare_pro?useSSL=false&serverTimezone=UTC&allowPublicKeyRetrieval=true
spring.datasource.username=root
spring.datasource.password=YOUR_MYSQL_PASSWORD
```

**Run in Eclipse:**
- File → Import → Maven → Existing Maven Projects
- Right-click `MedicareProApplication.java` → Run As → Java Application

**Or run with Maven:**
```bash
mvn spring-boot:run
```

Backend starts at: `http://localhost:8080`

---

### 💻 3. Frontend Setup

```bash
cd medicare-pro-frontend
npm install
npm run dev
```

Frontend starts at: `http://localhost:5173`

---

## 🔗 API Endpoints

### 👤 User / Patient
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/api/v1/user/register` | ❌ | Register patient |
| POST | `/api/v1/user/login` | ❌ | Patient login |
| GET | `/api/v1/user/profile` | ✅ | Get own profile |

### 🩺 Doctor — Public
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/api/v1/doctor/register` | ❌ | Register doctor |
| POST | `/api/v1/doctor/login` | ❌ | Doctor login |
| GET | `/api/v1/doctor/all` | ✅ | All approved doctors |
| GET | `/api/v1/doctor/{id}` | ✅ | Single doctor info |

### 🩺 Doctor — Protected
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/api/v1/doctor/doctor-info/dashboard` | ✅ | Dashboard stats |
| GET | `/api/v1/doctor/doctor-info/profile` | ✅ | Doctor profile |
| GET | `/api/v1/doctor/doctor-info/appointments` | ✅ | All appointments |
| POST | `/api/v1/doctor/doctor-info/update-status` | ✅ | Approve/Reject |

### 📅 Appointments
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/api/v1/appointment/book` | ✅ | Book appointment |
| GET | `/api/v1/appointment/my-appointments` | ✅ | My appointments |

---

## 🌐 Deployment

| Part | Platform | URL |
|------|----------|-----|
| Frontend | Vercel | `https://medicare-pro.vercel.app` |
| Backend | Railway | `https://medicare-pro-backend.up.railway.app` |
| Database | Railway MySQL | Managed by Railway |

### Deploy Frontend to Vercel
1. Push code to GitHub
2. Go to [vercel.com](https://vercel.com) → New Project → Import repo
3. Set Root Directory: `medicare-pro-frontend`
4. Add env variable: `VITE_API_URL=https://your-backend.railway.app`
5. Deploy ✅

### Deploy Backend to Railway
1. Go to [railway.app](https://railway.app) → New Project
2. Add MySQL service first
3. Add GitHub repo service → Root Directory: `medicare-pro-backend`
4. Set environment variables (DB credentials + JWT secret)
5. Deploy ✅

---

## 🔐 Environment Variables

### Backend (Railway)
```env
SPRING_DATASOURCE_URL=jdbc:mysql://host:port/railway
SPRING_DATASOURCE_USERNAME=root
SPRING_DATASOURCE_PASSWORD=your_password
APP_JWT_SECRET=your_very_long_secret_key
SERVER_PORT=8080
```

### Frontend (Vercel)
```env
VITE_API_URL=https://your-backend-url.railway.app
```

---

## 👨‍💻 Author

**Saurabh Gunjal**

[![GitHub](https://img.shields.io/badge/GitHub-saurabhgunjal66-181717?style=for-the-badge&logo=github)](https://github.com/saurabhgunjal66)

---

## 📄 License

This project is licensed under the **MIT License** — feel free to use it for learning and projects.

---

<div align="center">

Made with ❤️ by **Saurabh Gunjal**

⭐ Star this repo if you found it helpful!

</div>
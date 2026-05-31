# MediCare Pro — Frontend (Vite + React)

Doctor appointment booking system built with Vite + React.

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Start dev server (proxies /api → Spring Boot on :8080)
npm run dev
```

App runs on **http://localhost:3000**

## Project Structure

```
src/
├── components/
│   ├── Navbar.jsx          # Patient navbar
│   └── DoctorNavbar.jsx    # Doctor navbar
├── pages/
│   ├── Login.jsx
│   ├── Register.jsx
│   ├── HomePage.jsx
│   ├── Doctors.jsx
│   ├── BookAppointment.jsx
│   ├── Dashboard.jsx
│   └── doctor/
│       ├── DoctorLogin.jsx
│       ├── DoctorRegister.jsx
│       ├── DoctorDashboard.jsx
│       ├── DoctorAppointments.jsx
│       └── DoctorProfile.jsx
├── styles/
│   └── index.css
├── App.jsx
└── main.jsx
```

## API Proxy

`vite.config.js` proxies `/api/*` to `http://localhost:8080` (Spring Boot backend).

Change the target port if your Spring Boot runs on a different port.

## Auth

- Patients  → JWT stored as `token` in localStorage
- Doctors   → JWT stored as `doctorToken` in localStorage

## Build for Production

```bash
npm run build   # Output → dist/
npm run preview # Preview the production build
```

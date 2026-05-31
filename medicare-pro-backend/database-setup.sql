-- ============================================================
--  MediCare Pro  —  MySQL Database Setup
--  Run this script ONCE before starting the backend.
-- ============================================================

-- 1. Create the database
CREATE DATABASE IF NOT EXISTS medicare_pro
    CHARACTER SET utf8mb4
    COLLATE utf8mb4_unicode_ci;

USE medicare_pro;

-- 2. Tables are created automatically by Hibernate (ddl-auto=update).
--    Nothing else to do here.

-- ── Optional: Verify tables after first run ──────────────────
-- SHOW TABLES;
-- DESC users;
-- DESC doctors;
-- DESC appointments;

-- ── Sample approved doctor (for quick testing) ───────────────
-- Password below is BCrypt of "password123"
-- INSERT INTO doctors (first_name, last_name, email, password, phone, specialization,
--     experience, fees_per_consultation, address, timing_start, timing_end, status, created_at)
-- VALUES ('Amit', 'Sharma', 'doctor@test.com',
--     '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy',
--     '9876543210', 'Cardiologist', 10, 500.00, 'Apollo Hospital, Pune',
--     '09:00', '17:00', 'approved', NOW());

-- Migration: 0003_fix_admin_password_hash
-- Description: Fix the admin user to have email and valid password hash
-- Date: 2026-01-28
-- 
-- This migration updates the existing ADMIN user to have:
-- - Email: admin@nexus.hotel
-- - Password: admin123 (bcrypt hashed)

-- Update the existing admin user with email and password
UPDATE users 
SET 
    email = 'admin@nexus.hotel',
    password_hash = '$2b$10$CiIXzPbt6DZRr079MLygWulHvzgdsd.iCHJDXHFXriNYhM/6L.ipq'
WHERE role = 'ADMIN' AND email IS NULL;

-- Also update if there's an admin with this email but wrong hash
UPDATE users 
SET password_hash = '$2b$10$CiIXzPbt6DZRr079MLygWulHvzgdsd.iCHJDXHFXriNYhM/6L.ipq'
WHERE email = 'admin@nexus.hotel' AND role = 'ADMIN';

-- Migration: Add multi-workspace support and admin authentication
-- Date: 2026-01-28

-- Step 0: Allow pin_code to be NULL (for Admin users)
ALTER TABLE users ALTER COLUMN pin_code DROP NOT NULL;

-- Step 1: Add new columns for admin authentication
ALTER TABLE users ADD COLUMN IF NOT EXISTS email VARCHAR(255);
ALTER TABLE users ADD COLUMN IF NOT EXISTS password_hash TEXT;

-- Step 2: Add workspaces array column (text[])
ALTER TABLE users ADD COLUMN IF NOT EXISTS workspaces TEXT[] DEFAULT '{}';

-- Step 3: Migrate existing department data to workspaces array
-- Only run if there are users with department set and empty workspace
UPDATE users SET workspaces = ARRAY[department::TEXT] WHERE department IS NOT NULL AND workspaces = '{}';

-- Step 4: Drop the old department column (optional, keeping for now for safety)
-- ALTER TABLE users DROP COLUMN department;

-- Step 5: Create workspace enum (for reference, not used in column)
DO $$ BEGIN
    CREATE TYPE workspace AS ENUM ('HOUSEKEEPING', 'LAUNDRY');
EXCEPTION
    WHEN duplicate_object THEN NULL;
END $$;

-- Step 6: Update seed data - Add admin user with email/password
-- Password: admin123 (bcrypt hash)
INSERT INTO users (name, role, email, password_hash, workspaces, pin_code)
VALUES (
    'Gerente Principal',
    'ADMIN',
    'admin@nexus.hotel',
    '$2b$10$rOzJqQZmUQQZmUQQZmUQQewYcWE5TqYlK0sN0xphqLqBmC5jO6W6W',
    '{}',
    NULL
) ON CONFLICT DO NOTHING;

-- Step 7: Update existing staff users to have workspaces array populated
UPDATE users 
SET workspaces = ARRAY['HOUSEKEEPING'] 
WHERE name = 'María García';

UPDATE users 
SET workspaces = ARRAY['LAUNDRY'] 
WHERE name = 'Pedro López';

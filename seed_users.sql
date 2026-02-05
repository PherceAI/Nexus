-- ============================================
-- Seed Users for Nexus Dashboard
-- ============================================
-- Este script crea usuarios de prueba para desarrollo
-- Passwords hasheados con bcrypt (10 rounds)

-- GERENTE (ADMIN)
-- Email: admin@hotel.com
-- Password: admin123
INSERT INTO users (name, email, role, password_hash, workspaces, created_at, updated_at)
VALUES (
    'Hotel Manager',
    'admin@hotel.com',
    'ADMIN',
    '$2b$10$YQR7V.gKK3k3WXZ7qF7qFe4vLh9X5Uj3xQZ5bZQx8KZ.9Xj0Z7YZy',
    ARRAY['HOUSEKEEPING', 'LAUNDRY']::workspace[],
    NOW(),
    NOW()
)
ON CONFLICT (email) DO UPDATE SET
    password_hash = EXCLUDED.password_hash,
    updated_at = NOW();

-- EMPLEADO DE LAVANDERÍA 1
-- PIN: 1111
INSERT INTO users (name, email, role, pin_code, workspaces, created_at, updated_at)
VALUES (
    'María García',
    'maria.garcia@hotel.com',
    'STAFF',
    '1111',
    ARRAY['LAUNDRY']::workspace[],
    NOW(),
    NOW()
)
ON CONFLICT (email) DO UPDATE SET
    pin_code = EXCLUDED.pin_code,
    workspaces = EXCLUDED.workspaces,
    updated_at = NOW();

-- EMPLEADO DE LAVANDERÍA 2
-- PIN: 2222
INSERT INTO users (name, email, role, pin_code, workspaces, created_at, updated_at)
VALUES (
    'Carlos Rodríguez',
    'carlos.rodriguez@hotel.com',
    'STAFF',
    '2222',
    ARRAY['LAUNDRY']::workspace[],
    NOW(),
    NOW()
)
ON CONFLICT (email) DO UPDATE SET
    pin_code = EXCLUDED.pin_code,
    workspaces = EXCLUDED.workspaces,
    updated_at = NOW();

-- EMPLEADO DE HOUSEKEEPING (CAMARERA)
-- PIN: 3333
INSERT INTO users (name, email, role, pin_code, workspaces, created_at, updated_at)
VALUES (
    'Ana Martínez',
    'ana.martinez@hotel.com',
    'STAFF',
    '3333',
    ARRAY['HOUSEKEEPING']::workspace[],
    NOW(),
    NOW()
)
ON CONFLICT (email) DO UPDATE SET
    pin_code = EXCLUDED.pin_code,
    workspaces = EXCLUDED.workspaces,
    updated_at = NOW();

-- EMPLEADO MULTI-ÁREA
-- PIN: 4444
INSERT INTO users (name, email, role, pin_code, workspaces, created_at, updated_at)
VALUES (
    'Luis Fernández',
    'luis.fernandez@hotel.com',
    'STAFF',
    '4444',
    ARRAY['HOUSEKEEPING', 'LAUNDRY']::workspace[],
    NOW(),
    NOW()
)
ON CONFLICT (email) DO UPDATE SET
    pin_code = EXCLUDED.pin_code,
    workspaces = EXCLUDED.workspaces,
    updated_at = NOW();

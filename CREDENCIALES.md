# 🔑 Credenciales de Acceso - Nexus Dashboard 2.0

> **Ambiente:** Desarrollo  
> **Fecha:** 2026-02-05

---

## 👔 GERENCIA (ADMIN)

### Acceso Web: http://localhost:3000/login

| Campo | Valor |
|-------|-------|
| **Email** | `admin@hotel.com` |
| **Password** | `admin123` |
| **Rol** | ADMIN |
| **Acceso** | Todas las áreas (Housekeeping, Lavandería) |

### Funcionalidades
- ✅ Ver analíticas y reportes de todas las áreas
- ✅ Gestionar configuración (máquinas, tipos de ciclo)
- ✅ Ver historial completo de todos los empleados
- ✅ Dashboard de supervisión

---

## 👥 EMPLEADOS (STAFF)

### Acceso Web: http://localhost:3000

Los empleados inician sesión con **PIN de 4 dígitos** (sin email/password).

### 1. María García - Lavandería

| Campo | Valor |
|-------|-------|
| **Nombre** | María García |
| **PIN** | `1111` |
| **Email** | maria.garcia@hotel.com |
| **Área** | Lavandería |

**Funcionalidades:**
- Iniciar ciclos de lavado
- Registrar fases (lavado, doblado, planchado)
- Completar ciclos
- Enviar reporte diario

---

### 2. Carlos Rodríguez - Lavandería

| Campo | Valor |
|-------|-------|
| **Nombre** | Carlos Rodríguez |
| **PIN** | `2222` |
| **Email** | carlos.rodriguez@hotel.com |
| **Área** | Lavandería |

**Funcionalidades:**
- Iniciar ciclos de lavado
- Registrar fases (lavado, doblado, planchado)
- Completar ciclos
- Enviar reporte diario

---

### 3. Ana Martínez - Housekeeping

| Campo | Valor |
|-------|-------|
| **Nombre** | Ana Martínez |
| **PIN** | `3333` |
| **Email** | ana.martinez@hotel.com |
| **Área** | Housekeeping (Camareras) |

**Funcionalidades:**
- Registrar limpieza de habitaciones
- Marcar estado de habitaciones
- Reportar incidencias

---

### 4. Luis Fernández - Multi-Área

| Campo | Valor |
|-------|-------|
| **Nombre** | Luis Fernández |
| **PIN** | `4444` |
| **Email** | luis.fernandez@hotel.com |
| **Áreas** | Housekeeping + Lavandería |

**Funcionalidades:**
- Acceso a ambas áreas
- Puede alternar entre workspaces
- Todas las funcionalidades de ambas áreas

---

## 🧪 Cómo Probar

### Login Gerente (ADMIN)
1. Ir a http://localhost:3000/login
2. Email: `admin@hotel.com`
3. Password: `admin123`
4. ✅ Acceso al dashboard de gerencia

### Login Empleado (STAFF - PIN)
1. Ir a http://localhost:3000
2. Ingresar PIN (Ej: `1111` para María)
3. ✅ Acceso al workspace asignado

---

## 🔒 Notas de Seguridad

- ⚠️ **Estas credenciales son SOLO para desarrollo**
- ⚠️ En producción, cambiar ALL passwords
- ⚠️ Los PINs deben ser personalizados por empleado
- ⚠️ El hash de password del admin es: `$2b$10$YQR7V.gKK3k3WXZ7qF7qFe4vLh9X5Uj3xQZ5bZQx8KZ.9Xj0Z7YZy`

---

## 📦 Datos de Prueba Disponibles

### Máquinas de Lavandería
- Lavadora 1 (20kg)
- Lavadora 2 (20kg)
- Lavadora 3 (35kg)
- Secadora 1 (25kg)
- Secadora 2 (25kg)

### Tipos de Ciclo
- Blancos 60° (60 min)
- Color 40° (40 min)
- Delicado 30° (30 min)
- Rápido (15 min)

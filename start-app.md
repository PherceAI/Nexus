# Task: Iniciar Aplicación (Docker)

## 📋 Descripción
Arranque completo del stack tecnológico (Postgres, API NestJS, Web Next.js) utilizando Docker Compose para asegurar un entorno de desarrollo consistente.

## 🛠️ Tech Stack
- **Docker / Docker Compose**
- **NestJS** (Backend)
- **Next.js** (Frontend)
- **PostgreSQL** (Database)

## 🏗️ Fases de Ejecución

### Fase 1: Preparación y Validación
- [x] Verificar disponibilidad de puertos (3000, 4000, 5432).
- [x] Validar archivos `.env` (si existen/son necesarios).

### Fase 2: Construcción y Arranque
- [x] Ejecutar `docker-compose up -d --build`.
- [x] Monitorear logs iniciales de los contenedores.

### Fase 3: Verificación de Salud (Health Checks)
- [x] Verificar que el contenedor de PostgreSQL esté `healthy`.
- [x] Verificar que el Backend esté respondiendo en `http://localhost:4000/api/health`.
- [x] Verificar que el Frontend esté accesible en `http://localhost:3000`.

### Fase 4: Finalización
- [ ] Entregar reporte de estado y URLs de acceso.

## 📈 Criterios de Aceptación
1. Contenedores `hotelero-db`, `hotelero-api` y `hotelero-web` en estado `running`.
2. Acceso exitoso a la interfaz de usuario.
3. Sin errores críticos en los logs de la base de datos.

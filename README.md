# 🏨 Hotelero Pro - Dockerized Monorepo

Sistema de gestión hotelera moderno con arquitectura de monorepo dockerizado.

## 📁 Estructura del Proyecto

```
hotelero-pro/
├── apps/
│   ├── api/          # Backend NestJS (Puerto 4000)
│   └── web/          # Frontend Next.js (Puerto 3000)
├── docker-compose.yml
├── .gitignore
└── README.md
```

## 🚀 Quick Start

### Prerrequisitos

- [Docker Desktop](https://www.docker.com/products/docker-desktop/) instalado y corriendo
- Git

### Levantar todo el stack

```bash
# Clonar el repositorio (si aplica)
git clone <repo-url>
cd hotelero-pro

# Levantar todos los servicios
docker-compose up --build
```

### Acceder a los servicios

| Servicio | URL | Descripción |
|----------|-----|-------------|
| **Frontend** | http://localhost:3000 | Aplicación Next.js |
| **Backend API** | http://localhost:4000/api | API NestJS |
| **Health Check** | http://localhost:4000/api/health | Estado del backend |
| **PostgreSQL** | localhost:5432 | Base de datos |

## 🛠️ Comandos Útiles

### Docker

```bash
# Levantar servicios (modo detached)
docker-compose up -d

# Ver logs en tiempo real
docker-compose logs -f

# Ver logs de un servicio específico
docker-compose logs -f api
docker-compose logs -f web

# Detener servicios
docker-compose down

# Detener y eliminar volúmenes (⚠️ borra datos de DB)
docker-compose down -v

# Reconstruir imágenes
docker-compose build --no-cache

# Acceder al shell de un contenedor
docker exec -it hotelero-api sh
docker exec -it hotelero-web sh
docker exec -it hotelero-db psql -U nexus -d nexus
```

### Desarrollo Local (sin Docker)

```bash
# Backend (apps/api)
cd apps/api
npm install
npm run start:dev

# Frontend (apps/web)
cd apps/web
npm install
npm run dev
```

## 🔧 Configuración de Entorno

### Backend (`apps/api/.env`)

```env
NODE_ENV=development
PORT=4000
DB_HOST=postgres          # Usar 'localhost' si corres sin Docker
DB_PORT=5432
DB_USERNAME=nexus
DB_PASSWORD=nexus
DB_DATABASE=nexus
CORS_ORIGIN=http://localhost:3000
```

### Frontend (`apps/web/.env.local`)

```env
NEXT_PUBLIC_API_URL=http://localhost:4000/api
NEXT_PUBLIC_SUPABASE_URL=<your-supabase-url>
NEXT_PUBLIC_SUPABASE_ANON_KEY=<your-supabase-key>
```

## 📊 Base de Datos

### Conexión PostgreSQL

- **Host**: `localhost` (desde tu máquina) / `postgres` (desde containers)
- **Puerto**: `5432`
- **Usuario**: `nexus`
- **Contraseña**: `nexus`
- **Base de datos**: `nexus`

### Conectar con cliente GUI

Usa DBeaver, TablePlus, pgAdmin o cualquier cliente PostgreSQL:

```
Host: localhost
Port: 5432
Database: nexus
Username: nexus
Password: nexus
```

## 🏗️ Arquitectura

```
┌─────────────────────────────────────────────────────────┐
│                    Docker Network                        │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────────┐  │
│  │  Frontend   │  │   Backend   │  │   PostgreSQL    │  │
│  │  (Next.js)  │──│  (NestJS)   │──│   (postgres)    │  │
│  │  :3000      │  │  :4000      │  │   :5432         │  │
│  └─────────────┘  └─────────────┘  └─────────────────┘  │
└─────────────────────────────────────────────────────────┘
         │                  │
    localhost:3000     localhost:4000
```

## 📝 Notas

- Los cambios en el código se reflejan automáticamente (hot-reload habilitado)
- Los datos de PostgreSQL persisten en el volumen `postgres_data`
- El frontend mantiene su conexión existente con Supabase

## 🐛 Troubleshooting

### El container no inicia

```bash
# Ver logs detallados
docker-compose logs api

# Verificar que Docker Desktop está corriendo
docker info
```

### Error de conexión a la base de datos

```bash
# Verificar que postgres está healthy
docker-compose ps

# Conectar manualmente
docker exec -it hotelero-db psql -U nexus -d nexus
```

### Hot-reload no funciona en Windows

Asegúrate de que `WATCHPACK_POLLING=true` está configurado en el docker-compose.yml (ya incluido).

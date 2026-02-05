# 📋 PRD - Nexus Dashboard 2.0

> **Product Requirements Document**  
> **Versión:** 2.0  
> **Fecha:** 2026-01-28  
> **Owner:** Product Team  
> **Estado:** Draft

---

## 📑 Índice

1. [Visión General](#1-visión-general)
2. [Actores y Perfiles (User Personas)](#2-actores-y-perfiles-user-personas)
3. [Flujos de Usuario (User Journeys)](#3-flujos-de-usuario-user-journeys)
4. [Requerimientos Funcionales](#4-requerimientos-funcionales)
5. [Requerimientos No Funcionales](#5-requerimientos-no-funcionales)
6. [Arquitectura del Sistema](#6-arquitectura-del-sistema)
7. [Data Model](#7-data-model)
8. [Roadmap y Fases](#8-roadmap-y-fases)
9. [Métricas de Éxito](#9-métricas-de-éxito)
10. [Riesgos y Mitigaciones](#10-riesgos-y-mitigaciones)

---

## 1. Visión General

### 1.1 Descripción del Producto

**Nexus Dashboard 2.0** es una plataforma híbrida de **Business Intelligence** y **Gestión Operativa** diseñada específicamente para la industria hotelera. El sistema actúa como un hub centralizado que:

- **Ingesta datos** de sistemas legacy (MySQL, ERP, Supabase)
- **Recibe datos manuales** cargados por el personal operativo
- **Procesa y visualiza** métricas en tiempo real
- **Genera alertas inteligentes** mediante análisis de IA

### 1.2 Problema que Resuelve

| Pain Point | Solución Nexus |
|------------|----------------|
| Datos dispersos en múltiples sistemas | Hub centralizado con integración multi-fuente |
| Reportes manuales en papel/Excel | Formularios digitales con validación |
| Falta de visibilidad en tiempo real | Dashboard con actualización automática |
| Decisiones basadas en intuición | Analytics y alertas basadas en data |
| Personal sin herramientas digitales | Mobile-first PWA para staff operativo |

### 1.3 Propuesta de Valor

> *"Dar al dueño una visión 360° en tiempo real del hotel y permitir al staff digitalizar sus reportes diarios desde cualquier dispositivo."*

### 1.4 Alcance del MVP

| ✅ En Alcance | ❌ Fuera de Alcance (v2.1+) |
|--------------|----------------------------|
| Dashboard ejecutivo | Predicciones ML avanzadas |
| RBAC básico (Admin/Staff) | Multi-property support |
| Formularios de carga por área | Integración PMS terceros |
| Conexión legacy read-only | Facturación electrónica |
| Alertas básicas | Chat interno |
| PWA mobile | App nativa iOS/Android |

---

## 2. Actores y Perfiles (User Personas)

### 2.1 Admin/Owner - "Carlos, El Dueño"

```
┌──────────────────────────────────────────────────────────────────┐
│  👤 PERSONA: Carlos (58 años)                                     │
│  📋 ROL: Propietario del Hotel                                    │
├──────────────────────────────────────────────────────────────────┤
│  🎯 GOALS:                                                        │
│  • Ver el rendimiento financiero del hotel en tiempo real        │
│  • Identificar problemas operativos antes de que escalen         │
│  • Comparar métricas históricas para toma de decisiones          │
│  • Recibir alertas cuando algo requiere atención                 │
├──────────────────────────────────────────────────────────────────┤
│  😤 PAIN POINTS:                                                  │
│  • "Tengo que esperar al fin de mes para saber cómo va el hotel" │
│  • "No sé cuánto jabón gastamos por huésped"                     │
│  • "Los reportes en papel se pierden o son ilegibles"            │
├──────────────────────────────────────────────────────────────────┤
│  💻 TECH SAVVINESS: Media                                         │
│  📱 DISPOSITIVO PRINCIPAL: Desktop (oficina), Tablet (casual)    │
│  ⏰ HORARIO DE USO: 8am-6pm, consultas ocasionales nocturnas     │
└──────────────────────────────────────────────────────────────────┘
```

**Accesos:**
- ✅ Dashboard principal completo
- ✅ Analytics y reportes financieros
- ✅ Vista de ocupación y reservas
- ✅ Inventario y alertas de stock
- ✅ Gestión de empleados
- ✅ Configuración del sistema
- ❌ No carga datos manuales operacionales

---

### 2.2 Staff - Personal Operativo

El Staff se divide en roles especializados por área:

#### 2.2.1 Housekeeping - "María, Camarera de Pisos"

```
┌──────────────────────────────────────────────────────────────────┐
│  👤 PERSONA: María (42 años)                                      │
│  📋 ROL: Camarera de Pisos                                        │
├──────────────────────────────────────────────────────────────────┤
│  🎯 TAREAS DIARIAS:                                               │
│  • Reportar habitaciones limpiadas                               │
│  • Registrar amenities usados (jabón, shampoo, toallas)          │
│  • Reportar incidencias (desperfectos, objetos olvidados)        │
│  • Marcar habitaciones listas para check-in                      │
├──────────────────────────────────────────────────────────────────┤
│  😤 PAIN POINTS:                                                  │
│  • "Lleno formularios en papel que después nadie lee"            │
│  • "A veces me olvido de anotar algo y luego no puedo"           │
│  • "No sé qué habitaciones me tocan hasta que llego"             │
├──────────────────────────────────────────────────────────────────┤
│  💻 TECH SAVVINESS: Baja-Media                                    │
│  📱 DISPOSITIVO: Smartphone personal o tablet del hotel          │
│  ⏰ HORARIO: 7am-3pm                                              │
└──────────────────────────────────────────────────────────────────┘
```

#### 2.2.2 Laundry - "Pedro, Encargado de Lavandería"

```
┌──────────────────────────────────────────────────────────────────┐
│  👤 PERSONA: Pedro (35 años)                                      │
│  📋 ROL: Encargado de Lavandería                                  │
├──────────────────────────────────────────────────────────────────┤
│  🎯 TAREAS DIARIAS:                                               │
│  • Registrar kg de ropa lavada (sábanas, toallas, uniformes)     │
│  • Reportar consumo de detergente y suavizante                   │
│  • Marcar prendas dañadas o perdidas                             │
│  • Reportar estado de máquinas                                   │
├──────────────────────────────────────────────────────────────────┤
│  💻 TECH SAVVINESS: Media                                         │
│  📱 DISPOSITIVO: Tablet fija en lavandería                       │
│  ⏰ HORARIO: 6am-2pm / 2pm-10pm (turnos)                         │
└──────────────────────────────────────────────────────────────────┘
```

#### 2.2.3 Kitchen - "Rosa, Jefa de Cocina"

```
┌──────────────────────────────────────────────────────────────────┐
│  👤 PERSONA: Rosa (48 años)                                       │
│  📋 ROL: Jefa de Cocina                                           │
├──────────────────────────────────────────────────────────────────┤
│  🎯 TAREAS DIARIAS:                                               │
│  • Registrar desayunos servidos (por tipo: continental, buffet)  │
│  • Reportar insumos utilizados                                   │
│  • Registrar desperdicios/mermas                                 │
│  • Anotar platos del día y ventas del restaurante               │
├──────────────────────────────────────────────────────────────────┤
│  💻 TECH SAVVINESS: Baja                                          │
│  📱 DISPOSITIVO: Tablet fija en cocina                           │
│  ⏰ HORARIO: 5am-1pm / 1pm-9pm (turnos)                          │
└──────────────────────────────────────────────────────────────────┘
```

#### 2.2.4 Maintenance - "Luis, Técnico de Mantenimiento"

```
┌──────────────────────────────────────────────────────────────────┐
│  👤 PERSONA: Luis (40 años)                                       │
│  📋 ROL: Técnico de Mantenimiento                                 │
├──────────────────────────────────────────────────────────────────┤
│  🎯 TAREAS DIARIAS:                                               │
│  • Registrar reparaciones realizadas                             │
│  • Reportar materiales utilizados                                │
│  • Marcar estado de equipos (AC, calderas, ascensores)           │
│  • Programar mantenimientos preventivos                          │
├──────────────────────────────────────────────────────────────────┤
│  💻 TECH SAVVINESS: Media-Alta                                    │
│  📱 DISPOSITIVO: Smartphone personal, se mueve por todo el hotel │
│  ⏰ HORARIO: 8am-5pm + guardias                                  │
└──────────────────────────────────────────────────────────────────┘
```

---

### 2.3 Matriz de Permisos (RBAC)

| Módulo | Admin | Housekeeping | Laundry | Kitchen | Maintenance |
|--------|-------|--------------|---------|---------|-------------|
| Dashboard Principal | ✅ Full | ❌ | ❌ | ❌ | ❌ |
| Analytics Financiero | ✅ Full | ❌ | ❌ | ❌ | ❌ |
| Gestión Habitaciones | ✅ Full | 👁️ Ver asignadas | ❌ | ❌ | 👁️ Ver con incidencias |
| Inventario | ✅ Full | 👁️ Ver área | 👁️ Ver área | 👁️ Ver área | 👁️ Ver área |
| Form: Limpieza | ❌ | ✅ Write | ❌ | ❌ | ❌ |
| Form: Lavandería | ❌ | ❌ | ✅ Write | ❌ | ❌ |
| Form: Cocina | ❌ | ❌ | ❌ | ✅ Write | ❌ |
| Form: Mantenimiento | ❌ | ❌ | ❌ | ❌ | ✅ Write |
| Empleados | ✅ Full | ❌ | ❌ | ❌ | ❌ |
| Configuración | ✅ Full | ❌ | ❌ | ❌ | ❌ |

**Leyenda:**
- ✅ Full: Lectura + Escritura + Eliminación
- 👁️ Ver: Solo lectura (read-only)
- ❌: Sin acceso

---

## 3. Flujos de Usuario (User Journeys)

### 3.1 Flujo Staff: Carga de Datos Diaria

```mermaid
flowchart TD
    A[📱 Staff abre PWA] --> B{¿Autenticado?}
    B -->|No| C[Login con credenciales]
    B -->|Sí| D{¿Múltiples áreas?}
    C --> D
    D -->|Sí| E[Seleccionar área de trabajo]
    D -->|No| F[Vista: Formulario del día]
    E --> F
    F --> G[Llenar formulario]
    G --> H{¿Datos válidos?}
    H -->|No| I[Mostrar errores de validación]
    I --> G
    H -->|Sí| J[Guardar datos]
    J --> K[✅ Confirmación visual]
    K --> L{¿Más datos?}
    L -->|Sí| G
    L -->|No| M[📱 Cerrar o siguiente tarea]
```

#### Detalles del Flujo Staff:

| Paso | Acción | Pantalla | Validaciones |
|------|--------|----------|--------------|
| 1 | Abrir PWA | Splash screen | - |
| 2 | Login | `/login` | Email + Password |
| 3 | Selección área | `/area-select` | Solo si tiene múltiples áreas |
| 4 | Ver formulario | `/entry/{area}` | Formulario dinámico según área |
| 5 | Llenar datos | Mismo | Campos requeridos, rangos numéricos |
| 6 | Guardar | POST API | Timestamp automático, user_id |
| 7 | Confirmación | Toast/Modal | Opción de agregar más |

---

### 3.2 Flujo Owner: Análisis y Decisiones

```mermaid
flowchart TD
    A[💻 Owner abre Dashboard] --> B[Login SSO/Password]
    B --> C[🏠 Dashboard Principal]
    C --> D{¿Qué analizar?}
    
    D -->|Finanzas| E[📊 Panel Financiero]
    D -->|Ocupación| F[🛏️ Mapa de Habitaciones]
    D -->|Inventario| G[📦 Stock y Alertas]
    D -->|Operaciones| H[⚙️ Métricas por Área]
    
    E --> I[Drill-down: Ingresos vs Gastos]
    F --> J[Drill-down: Por tipo de habitación]
    G --> K[Drill-down: Por departamento]
    H --> L[Drill-down: Cruce de datos]
    
    I --> M[📈 Ver tendencias]
    J --> M
    K --> M
    L --> M
    
    M --> N{¿Requiere acción?}
    N -->|Sí| O[Crear tarea/alerta]
    N -->|No| P[Exportar reporte]
    
    O --> Q[Asignar responsable]
    P --> R[PDF/Excel]
```

#### Análisis Cruzados Disponibles:

| Análisis | Descripción | Insight Ejemplo |
|----------|-------------|-----------------|
| Ocupación vs Gasto Jabón | Correlación entre huéspedes y amenities | "Con 80% ocupación gastamos 2.5kg jabón/día" |
| Ocupación vs Lavandería | Kg ropa por huésped ocupado | "Promedio: 3.2kg ropa/huésped/noche" |
| Desayunos vs Ocupación | Ratio de uso del desayuno incluido | "Solo 65% de huéspedes usan el desayuno" |
| Mantenimiento vs Tipo Hab. | Qué habitaciones requieren más reparaciones | "Ejecutivas tienen 2x más incidencias" |
| Ingresos vs Día Semana | Patrones de ocupación semanal | "Viernes-Domingo: +40% ingresos" |

---

### 3.3 Flujo: Alerta Inteligente

```mermaid
flowchart LR
    A[📊 Sistema detecta anomalía] --> B{Tipo de alerta}
    B -->|Stock bajo| C[⚠️ Alerta Inventario]
    B -->|Gasto inusual| D[💰 Alerta Financiera]  
    B -->|Mantenimiento urgente| E[🔧 Alerta Operativa]
    
    C --> F[Push notification a Admin]
    D --> F
    E --> F
    
    F --> G[Admin revisa en Dashboard]
    G --> H{Acción}
    H -->|Comprar| I[Crear orden de compra]
    H -->|Investigar| J[Drill-down en datos]
    H -->|Ignorar| K[Marcar como revisado]
```

---

## 4. Requerimientos Funcionales

### 4.1 Auth System (RBAC)

| ID | Requerimiento | Prioridad | Criterio de Aceptación |
|----|---------------|-----------|------------------------|
| AUTH-01 | Login con email/password | P0 | Usuario puede autenticarse en <3s |
| AUTH-02 | Roles predefinidos (Admin/Staff/*) | P0 | Sistema valida rol antes de mostrar UI |
| AUTH-03 | Asignación de áreas a Staff | P0 | Admin puede asignar 1+ áreas a cada staff |
| AUTH-04 | Sesión persistente (7 días) | P1 | Usuario no re-login cada visita |
| AUTH-05 | Logout + invalidación de sesión | P1 | Token invalidado en servidor |
| AUTH-06 | SSO con Google Workspace | P2 | Admin puede usar cuenta corporativa |
| AUTH-07 | 2FA para Admin | P2 | TOTP obligatorio para rol Admin |

---

### 4.2 Data Ingestion Modules

#### 4.2.1 Formularios de Housekeeping

| Campo | Tipo | Validación | Obligatorio |
|-------|------|------------|-------------|
| Habitación | Select (from rooms) | Debe estar asignada | ✅ |
| Estado final | Enum: Limpia/Pendiente/Incidencia | - | ✅ |
| Amenities usados | Multi-select | - | ❌ |
| Cantidad amenity | Number[] | Min: 0, Max: 50 | Si amenity seleccionado |
| Observaciones | Text | Max 500 chars | ❌ |
| Foto incidencia | Image upload | Max 5MB, jpg/png | Si estado=Incidencia |

#### 4.2.2 Formularios de Lavandería

| Campo | Tipo | Validación | Obligatorio |
|-------|------|------------|-------------|
| Tipo de ropa | Enum: Sábanas/Toallas/Uniformes/Otros | - | ✅ |
| Peso (kg) | Number | Min: 0.1, Max: 500 | ✅ |
| Detergente usado (L) | Number | Min: 0, Max: 50 | ✅ |
| Suavizante usado (L) | Number | Min: 0, Max: 50 | ❌ |
| Prendas dañadas | Number | Min: 0 | ❌ |
| Estado máquinas | Enum: OK/Falla/Mantenimiento | - | ✅ |
| Observaciones | Text | Max 500 chars | ❌ |

#### 4.2.3 Formularios de Cocina

| Campo | Tipo | Validación | Obligatorio |
|-------|------|------------|-------------|
| Turno | Enum: Desayuno/Almuerzo/Cena | - | ✅ |
| Comensales | Number | Min: 0, Max: 500 | ✅ |
| Tipo servicio | Enum: Buffet/A la carta/Mixto | - | ✅ |
| Insumo utilizado | Multi-select (from inventory) | - | ❌ |
| Cantidad insumo | Number[] | - | Si insumo seleccionado |
| Merma/Desperdicio (kg) | Number | Min: 0 | ❌ |
| Plato del día | Text | Max 200 chars | ❌ |
| Ventas restaurante ($) | Number | Min: 0 | Si Almuerzo/Cena |

#### 4.2.4 Formularios de Mantenimiento

| Campo | Tipo | Validación | Obligatorio |
|-------|------|------------|-------------|
| Ubicación | Select: Habitación/Área común/Exterior | - | ✅ |
| Habitación (si aplica) | Select (from rooms) | - | Condicional |
| Tipo de trabajo | Enum: Correctivo/Preventivo/Mejora | - | ✅ |
| Categoría | Enum: Eléctrico/Plomería/AC/Carpintería/Otro | - | ✅ |
| Descripción | Text | Min 10 chars, Max 500 | ✅ |
| Materiales usados | Multi-select (from inventory) | - | ❌ |
| Cantidad material | Number[] | - | Si material seleccionado |
| Tiempo empleado (min) | Number | Min: 5, Max: 480 | ✅ |
| Estado final | Enum: Resuelto/Pendiente/Requiere proveedor | - | ✅ |
| Foto antes/después | Image upload x2 | Max 5MB each | ❌ |

---

### 4.3 Integration Hub

| ID | Integración | Tipo | Frecuencia | Datos |
|----|-------------|------|------------|-------|
| INT-01 | MySQL Legacy (Reservas) | Read-only | Real-time | Reservas, check-in/out |
| INT-02 | Supabase (Habitaciones) | Read-only | Real-time | Estado actual habitaciones |
| INT-03 | ERP Contable | Read-only | Diario (batch) | Ingresos, gastos, facturas |
| INT-04 | Google Sheets (Legacy) | Read-only | Horario | Inventario histórico |

#### Diagrama de Integración:

```
┌─────────────────────────────────────────────────────────────────────┐
│                        NEXUS DASHBOARD 2.0                          │
├─────────────────────────────────────────────────────────────────────┤
│                                                                     │
│  ┌───────────────┐    ┌───────────────┐    ┌───────────────┐       │
│  │   Frontend    │    │   Backend     │    │   PostgreSQL  │       │
│  │   (Next.js)   │◄──►│   (NestJS)    │◄──►│   (Primary)   │       │
│  │   :3000       │    │   :4000       │    │   :5432       │       │
│  └───────────────┘    └───────┬───────┘    └───────────────┘       │
│                               │                                     │
└───────────────────────────────┼─────────────────────────────────────┘
                                │
            ┌───────────────────┼───────────────────┐
            │                   │                   │
            ▼                   ▼                   ▼
    ┌───────────────┐   ┌───────────────┐   ┌───────────────┐
    │  MySQL Legacy │   │   Supabase    │   │   ERP/API     │
    │  (Reservas)   │   │ (Habitaciones)│   │  (Contable)   │
    │  READ-ONLY    │   │  READ-ONLY    │   │  READ-ONLY    │
    └───────────────┘   └───────────────┘   └───────────────┘
```

---

### 4.4 Dashboard & Analytics

| ID | Feature | Descripción | Prioridad |
|----|---------|-------------|-----------|
| DASH-01 | KPIs principales | Ocupación, Ingresos, Gastos, Desayunos | P0 |
| DASH-02 | Gráficos de tendencia | Line charts con histórico 30 días | P0 |
| DASH-03 | Mapa de habitaciones | Grid visual con estado en tiempo real | P0 |
| DASH-04 | Alertas activas | Lista de issues pendientes | P0 |
| DASH-05 | Drill-down por área | Click en KPI → detalle | P1 |
| DASH-06 | Comparativas período | vs semana/mes anterior | P1 |
| DASH-07 | Export a PDF/Excel | Reportes descargables | P1 |
| DASH-08 | Análisis cruzados | Ocupación vs Consumos | P2 |
| DASH-09 | Predicciones IA | Forecast ocupación | P3 |

---

## 5. Requerimientos No Funcionales

### 5.1 Performance

| Métrica | Target | Medición |
|---------|--------|----------|
| Time to First Byte (TTFB) | < 200ms | Lighthouse |
| First Contentful Paint (FCP) | < 1.5s | Lighthouse |
| Time to Interactive (TTI) | < 3s | Lighthouse |
| API Response Time (p95) | < 500ms | APM |
| Database Query Time (p95) | < 100ms | Query logs |

### 5.2 Responsive Design

| Pantalla | Enfoque | Breakpoints |
|----------|---------|-------------|
| Staff PWA | **Mobile-First** | 320px - 768px |
| Admin Dashboard | **Desktop-First** | 1024px - 1920px+ |
| Tablet Support | Adaptive | 768px - 1024px |

### 5.3 PWA Requirements

| Feature | Staff PWA | Admin Web |
|---------|-----------|-----------|
| Installable | ✅ Required | ❌ Optional |
| Offline Mode | ✅ Queue submissions | ❌ Not required |
| Push Notifications | ✅ Tareas asignadas | ✅ Alertas críticas |
| Background Sync | ✅ Submit when online | ❌ Not required |
| Cache Strategy | StaleWhileRevalidate | NetworkFirst |

### 5.4 Offline Capability

> **Use Case:** Staff en sótanos/lavandería sin WiFi

```
┌─────────────────────────────────────────────────────────────┐
│                    OFFLINE STRATEGY                          │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  1. Staff llena formulario SIN conexión                     │
│                    ↓                                        │
│  2. Datos se guardan en IndexedDB local                     │
│                    ↓                                        │
│  3. UI muestra: "📴 Guardado offline - se enviará pronto"  │
│                    ↓                                        │
│  4. Service Worker detecta conexión                         │
│                    ↓                                        │
│  5. Background Sync envía datos a API                       │
│                    ↓                                        │
│  6. Push notification: "✅ Datos sincronizados"             │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

### 5.5 Security

| Requerimiento | Implementación | Prioridad |
|---------------|----------------|-----------|
| HTTPS obligatorio | SSL/TLS 1.3 | P0 |
| Auth tokens seguros | JWT + HttpOnly cookies | P0 |
| Rate limiting | 100 req/min por IP | P0 |
| Input sanitization | Zod validation | P0 |
| SQL injection prevention | Parameterized queries | P0 |
| XSS prevention | Content Security Policy | P0 |
| CORS restrictivo | Whitelist origins | P0 |
| Audit logging | Todas las acciones de Admin | P1 |
| Data encryption at rest | AES-256 | P1 |

### 5.6 Accessibility

| Criterio | Target | Medición |
|----------|--------|----------|
| WCAG 2.1 | Level AA | axe-core |
| Color Contrast | 4.5:1 text, 3:1 large | Lighthouse |
| Keyboard Navigation | 100% features | Manual |
| Screen Reader | Compatible | NVDA/VoiceOver |
| Touch Targets | Min 44x44px | Mobile audit |

---

## 6. Arquitectura del Sistema

### 6.1 Stack Tecnológico

| Capa | Tecnología | Justificación |
|------|------------|---------------|
| **Frontend** | Next.js 15 + React 19 | SSR, App Router, RSC |
| **UI Components** | Shadcn/ui + Radix | Accesibilidad built-in |
| **Styling** | Tailwind CSS v4 | Utility-first, design tokens |
| **State** | Zustand + React Query | Simple state + server cache |
| **Backend** | NestJS 10 | TypeScript, modular, testable |
| **Database** | PostgreSQL 16 | ACID, JSON support, performance |
| **ORM** | TypeORM | Type-safe queries |
| **Cache** | Redis (futuro) | Session, rate limiting |
| **Auth** | Supabase Auth / NextAuth | SSO ready |
| **Infra** | Docker + Docker Compose | Portable, reproducible |

### 6.2 Estructura de Directorios

```
nexus-dashboard/
├── apps/
│   ├── web/                      # Next.js Frontend
│   │   ├── src/
│   │   │   ├── app/              # App Router pages
│   │   │   │   ├── (admin)/      # Admin routes (dashboard, analytics)
│   │   │   │   ├── (staff)/      # Staff routes (entry forms)
│   │   │   │   ├── api/          # API routes (BFF)
│   │   │   │   └── auth/         # Auth pages
│   │   │   ├── components/       # React components
│   │   │   │   ├── ui/           # Base UI (shadcn)
│   │   │   │   ├── forms/        # Form components
│   │   │   │   ├── charts/       # Visualization
│   │   │   │   └── layout/       # Layout components
│   │   │   ├── hooks/            # Custom hooks
│   │   │   ├── lib/              # Utilities
│   │   │   └── types/            # TypeScript types
│   │   └── public/
│   │       ├── manifest.json     # PWA manifest
│   │       └── sw.js             # Service Worker
│   │
│   └── api/                      # NestJS Backend
│       └── src/
│           ├── modules/
│           │   ├── auth/         # Authentication
│           │   ├── users/        # User management
│           │   ├── entries/      # Data entry endpoints
│           │   ├── rooms/        # Room management
│           │   ├── inventory/    # Inventory
│           │   ├── analytics/    # Analytics engine
│           │   └── integrations/ # External system connectors
│           ├── common/           # Shared utilities
│           └── config/           # Configuration
│
├── packages/                     # Shared packages (futuro)
│   └── types/                    # Shared TypeScript types
│
├── docker-compose.yml
├── .env.example
└── README.md
```

---

## 7. Data Model

### 7.1 Entidades Principales

```
┌─────────────────┐     ┌─────────────────┐     ┌─────────────────┐
│      User       │     │   Department    │     │      Room       │
├─────────────────┤     ├─────────────────┤     ├─────────────────┤
│ id              │     │ id              │     │ id              │
│ email           │     │ name            │     │ number          │
│ password_hash   │     │ code            │     │ type            │
│ role            │────►│ manager_id      │     │ status          │
│ departments[]   │     └─────────────────┘     │ floor           │
│ status          │                             │ price           │
└─────────────────┘                             └─────────────────┘
        │                                               │
        │                                               │
        ▼                                               ▼
┌─────────────────┐                             ┌─────────────────┐
│   DataEntry     │                             │   Reservation   │
├─────────────────┤                             ├─────────────────┤
│ id              │                             │ id              │
│ user_id         │                             │ room_id         │
│ department_id   │                             │ guest_name      │
│ entry_type      │                             │ check_in        │
│ data (JSONB)    │                             │ check_out       │
│ created_at      │                             │ status          │
│ synced_at       │                             │ total_amount    │
└─────────────────┘                             └─────────────────┘
```

### 7.2 Data Entry JSONB Schema

```typescript
// Housekeeping Entry
interface HousekeepingEntry {
  room_id: string;
  status: 'clean' | 'pending' | 'issue';
  amenities: {
    item_id: string;
    quantity: number;
  }[];
  notes?: string;
  issue_photo?: string;
}

// Laundry Entry
interface LaundryEntry {
  type: 'sheets' | 'towels' | 'uniforms' | 'other';
  weight_kg: number;
  detergent_liters: number;
  softener_liters?: number;
  damaged_items?: number;
  machine_status: 'ok' | 'issue' | 'maintenance';
  notes?: string;
}

// Kitchen Entry
interface KitchenEntry {
  shift: 'breakfast' | 'lunch' | 'dinner';
  guests_served: number;
  service_type: 'buffet' | 'a_la_carte' | 'mixed';
  items_used: {
    item_id: string;
    quantity: number;
  }[];
  waste_kg?: number;
  daily_special?: string;
  restaurant_sales?: number;
}

// Maintenance Entry
interface MaintenanceEntry {
  location_type: 'room' | 'common_area' | 'exterior';
  room_id?: string;
  work_type: 'corrective' | 'preventive' | 'improvement';
  category: 'electrical' | 'plumbing' | 'ac' | 'carpentry' | 'other';
  description: string;
  materials_used: {
    item_id: string;
    quantity: number;
  }[];
  time_minutes: number;
  status: 'resolved' | 'pending' | 'requires_vendor';
  photos?: string[];
}
```

---

## 8. Roadmap y Fases

### 8.1 Fase 1: Foundation (4 semanas)

| Semana | Entregable | Owner |
|--------|------------|-------|
| W1 | Auth system + RBAC | Backend |
| W1 | UI base (Layout, Navigation) | Frontend |
| W2 | User management CRUD | Full-stack |
| W2 | Department configuration | Full-stack |
| W3 | Formulario Housekeeping | Full-stack |
| W3 | Formulario Lavandería | Full-stack |
| W4 | Formulario Cocina | Full-stack |
| W4 | Formulario Mantenimiento | Full-stack |

### 8.2 Fase 2: Analytics (3 semanas)

| Semana | Entregable | Owner |
|--------|------------|-------|
| W5 | Dashboard principal | Frontend |
| W5 | API agregaciones | Backend |
| W6 | Integración MySQL legacy | Backend |
| W6 | Integración Supabase | Backend |
| W7 | Gráficos y visualizaciones | Frontend |
| W7 | Alertas básicas | Full-stack |

### 8.3 Fase 3: PWA & Polish (2 semanas)

| Semana | Entregable | Owner |
|--------|------------|-------|
| W8 | Service Worker + Offline | Frontend |
| W8 | Push Notifications | Full-stack |
| W9 | Testing E2E | QA |
| W9 | Performance optimization | Full-stack |

### 8.4 Fase 4: Launch (1 semana)

| Día | Actividad |
|-----|-----------|
| D1 | Deploy staging |
| D2 | UAT con usuarios reales |
| D3-4 | Bug fixes |
| D5 | Deploy producción |
| D5 | Training staff |

---

## 9. Métricas de Éxito

### 9.1 KPIs de Producto

| Métrica | Target (3 meses) | Medición |
|---------|------------------|----------|
| Adopción Staff | 90% usando PWA diariamente | Analytics |
| Data Entries/día | +200 registros | DB count |
| Tiempo carga formulario | < 5 min promedio | Analytics |
| Satisfacción Owner | NPS > 8 | Survey |
| Reducción reportes papel | -80% | Entrevistas |

### 9.2 KPIs Técnicos

| Métrica | Target | Herramienta |
|---------|--------|-------------|
| Uptime | 99.5% | Monitoring |
| Error rate | < 0.5% | Sentry |
| Lighthouse Score | > 90 | Lighthouse |
| Test Coverage | > 80% | Jest |
| Build Time | < 3 min | CI/CD |

---

## 10. Riesgos y Mitigaciones

| Riesgo | Probabilidad | Impacto | Mitigación |
|--------|--------------|---------|------------|
| Staff no adopta PWA | Media | Alto | Training, UI ultra-simple, rollout gradual |
| Integración legacy falla | Alta | Medio | Fallback manual, cache agresivo |
| Offline sync conflictos | Media | Medio | Conflict resolution UI, last-write-wins |
| Performance en mobile viejo | Media | Medio | Lightweight bundles, code splitting |
| Scope creep | Alta | Alto | PRD estricto, change request formal |

---

## 📎 Anexos

### A. Glosario

| Término | Definición |
|---------|------------|
| PWA | Progressive Web App |
| RBAC | Role-Based Access Control |
| BFF | Backend For Frontend |
| RSC | React Server Components |
| SSR | Server-Side Rendering |

### B. Referencias

- [Next.js 15 Docs](https://nextjs.org/docs)
- [NestJS Docs](https://docs.nestjs.com)
- [Supabase Docs](https://supabase.com/docs)
- [WCAG 2.1 Guidelines](https://www.w3.org/WAI/WCAG21/quickref/)

---

> **Documento preparado por:** Product Team  
> **Revisión requerida por:** Tech Lead, UX Lead, Owner  
> **Próxima revisión:** 2026-02-04

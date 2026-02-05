import { NavItem } from "@/types";

// --- CONFIGURACIÓN GLOBAL ---
export const GEMINI_MODEL_NAME = "gemini-2.5-flash";

// API URL for backend connection
export const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000/api";

// --- NAVEGACIÓN ---
export const NAV_ITEMS: NavItem[] = [
    {
        name: "Dashboard",
        path: "/dashboard",
        subtitle: "Vista general del hotel en tiempo real.",
    },
    {
        name: "Orquestador IA",
        path: "/assistant",
        subtitle: "Inteligencia artificial para gestión avanzada.",
        status: "active",
    },
    {
        name: "Analítica",
        path: "/analytics",
        subtitle: "Genera reportes y visualiza métricas clave del hotel.",
    },
    {
        name: "Habitaciones",
        path: "/rooms",
        subtitle: "Gestiona el estado y la disponibilidad de las habitaciones.",
    },
    {
        name: "Inventario",
        path: "/warehouse",
        subtitle: "Controla el stock de suministros del hotel.",
    },
    {
        name: "Tareas",
        path: "/cleaning",
        subtitle: "Coordina las tareas de limpieza y mantenimiento.",
    },
    {
        name: "Trabajadores",
        path: "/workers",
        subtitle: "Gestión de personal y accesos.",
    },
    {
        name: "Departamentos",
        path: "/departments",
        subtitle: "Organiza los departamentos del hotel.",
    },
    {
        name: "Notificaciones",
        path: "/notifications",
        subtitle: "Revisa las últimas alertas y avisos.",
        badge: 3,
    },
    {
        name: "Ajustes",
        path: "/settings",
        subtitle: "Configura las preferencias de la aplicación.",
    },
];

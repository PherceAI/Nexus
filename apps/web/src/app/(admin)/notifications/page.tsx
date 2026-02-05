"use client";

export default function NotificationsPage() {
    return (
        <div className="flex items-center justify-center h-full p-8 relative overflow-hidden">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-primary/20 rounded-full blur-[100px]"></div>
            <div className="text-center relative z-10 p-10 rounded-3xl glass border border-white/5 max-w-lg w-full">
                <h1 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent mb-4">
                    Próximamente
                </h1>
                <p className="text-text-muted text-lg">
                    La sección de{" "}
                    <span className="text-text-main font-semibold">Notificaciones</span>{" "}
                    está en construcción en Nexus 2.0.
                </p>
            </div>
        </div>
    );
}






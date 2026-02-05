import { AppSidebar } from "@/components/app-sidebar";

export default function AdminLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="flex h-screen bg-white text-slate-900 overflow-hidden">
            <AppSidebar />
            <div className="flex-1 flex flex-col overflow-hidden">
                <main className="flex-1 overflow-x-hidden overflow-y-auto bg-slate-50">
                    {children}
                </main>
            </div>
        </div>
    );
}


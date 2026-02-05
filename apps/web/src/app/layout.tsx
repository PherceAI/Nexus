import type { Metadata } from "next";
import { Figtree } from "next/font/google";
import "./globals.css";

const figtree = Figtree({
    subsets: ["latin"],
    weight: ["400", "500", "700"],
    variable: "--font-figtree",
    display: "swap",
});

export const metadata: Metadata = {
    title: {
        template: '%s | Nexus Hotelero',
        default: 'Nexus Dashboard 2.0',
    },
    description: 'Plataforma integral de gestión operativa y business intelligence para hotelería moderna.',
    keywords: ['hotel', 'dashboard', 'management', 'housekeeping', 'laundry', 'nexus'],
    openGraph: {
        type: 'website',
        locale: 'es_ES',
        url: 'https://nexus-dashboard.hotel',
        title: 'Nexus Dashboard 2.0',
        description: 'Gestión inteligente para hoteles - Operaciones y Gerencia.',
        siteName: 'Nexus Hotelero',
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Nexus Dashboard 2.0',
        description: 'Gestión inteligente para hoteles.',
    },
    icons: {
        icon: '/favicon.ico',
        apple: '/apple-touch-icon.png',
    },
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="es">
            <body
                className={`${figtree.variable} antialiased font-sans selection:bg-primary selection:text-white`}
            >
                {children}
            </body>
        </html>
    );
}

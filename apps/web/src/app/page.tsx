"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function Home() {
    const router = useRouter();

    useEffect(() => {
        // Simple client-side check. Ideally valid validation happens on server/middleware.
        const staffUser = sessionStorage.getItem('staff_user');
        const adminUser = sessionStorage.getItem('admin_user');

        if (staffUser) {
            router.push('/workspace');
        } else if (adminUser) {
            router.push('/dashboard');
        } else {
            router.push('/login');
        }
    }, [router]);

    return null;
}

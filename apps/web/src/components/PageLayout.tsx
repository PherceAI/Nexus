"use client";

import React from "react";
import { usePathname } from "next/navigation";
import { NAV_ITEMS } from "@/lib/constants";
import Header from "./Header";

interface PageLayoutProps {
    children: React.ReactNode;
    actions?: React.ReactNode;
}

const PageLayout: React.FC<PageLayoutProps> = ({ children, actions }) => {
    const pathname = usePathname();
    const currentNavItem = NAV_ITEMS.find((item) => item.path === pathname);

    const title = currentNavItem?.name || "Hotelero Pro";
    const subtitle = currentNavItem?.subtitle || "Bienvenido a Nexus 2.0";

    return (
        <div className="p-6 lg:p-10 max-w-[1920px] mx-auto w-full">
            <Header title={title} subtitle={subtitle} actions={actions} />
            <div className="mt-8">{children}</div>
        </div>
    );
};

export default PageLayout;


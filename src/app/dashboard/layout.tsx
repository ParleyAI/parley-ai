import "@/styles/globals.css";
import { type Metadata } from "next";
import { Geist } from "next/font/google";
import ProjectStore from "./projectStore";
import DashboardLayout from "../_components/dashboardLayout";
import { api } from "@/trpc/server";
import NoProject from "./no-project";

export const metadata: Metadata = {
    title: "Dashboard - ParleyAI",
    description: "ParleyAI is a negotiation platform that uses AI to help you negotiate better deals and win more sales.",
    icons: [
        { rel: "icon", url: "/favicon.ico" },
        { rel: "apple-touch-icon", url: "/apple-touch-icon.png" },
        { rel: "icon", url: "/logo.png" },
    ],
};

const geist = Geist({
    subsets: ["latin"],
    variable: "--font-geist-sans",
});

export default async function RootLayout({
    children,
}: Readonly<{ children: React.ReactNode }>) {
    await api.user.findOrCreateUser();
    const projectsQuery = await api.project.getAll();

    return (
        <html lang="en" className={`${geist.variable}`}>
            <body>
                <ProjectStore>
                    <DashboardLayout>
                        <NoProject shouldOpen={projectsQuery.length === 0} />
                        {children}
                    </DashboardLayout>
                </ProjectStore>
            </body>
        </html>
    );
}

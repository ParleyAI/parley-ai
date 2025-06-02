import "@/styles/globals.css";
import { type Metadata } from "next";
import { Geist } from "next/font/google";
import ProjectStore from "./projectStore";
import DashboardLayout from "../_components/dashboardLayout";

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

export default function RootLayout({
    children,
}: Readonly<{ children: React.ReactNode }>) {
    return (
        <html lang="en" className={`${geist.variable}`}>
            <body>
                <ProjectStore>
                    <DashboardLayout>
                        {children}
                    </DashboardLayout>
                </ProjectStore>
            </body>
        </html>
    );
}

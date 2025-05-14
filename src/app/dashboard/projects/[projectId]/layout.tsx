import ProjectDashboardLayout from "@/app/_components/project-dashboard";

export default function Layout({ children }: { children: React.ReactNode }) {
    return (
        <ProjectDashboardLayout>
            {children}
        </ProjectDashboardLayout>
    )
}

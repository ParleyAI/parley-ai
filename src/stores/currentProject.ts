import type { Project } from "@prisma/client";
import { createContext } from "react";

export const CurrentProjectStore = createContext<{
    currentProject: Project | null;
    setCurrentProject: (project: Project | null) => void;
}>({
    currentProject: null,
    setCurrentProject: () => void 0,
});
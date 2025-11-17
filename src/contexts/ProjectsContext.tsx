import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import {
  getProjects,
  createProject,
  updateProject,
  deleteProject,
  getTodayTime,
  type Project,
} from "../lib/db";
import { toast } from "sonner";

interface ProjectWithTodayTime extends Project {
  todayTime?: number; // seconds
}

interface ProjectsContextType {
  projects: ProjectWithTodayTime[];
  loading: boolean;
  createNewProject: (project: Omit<Project, "id" | "created_at">) => Promise<number>;
  updateExistingProject: (id: number, updates: Partial<Project>) => Promise<void>;
  deleteExistingProject: (id: number) => Promise<void>;
  refreshProjects: () => Promise<void>;
  getProjectById: (id: number) => ProjectWithTodayTime | undefined;
}

const ProjectsContext = createContext<ProjectsContextType | undefined>(undefined);

export function ProjectsProvider({ children }: { children: ReactNode }) {
  const [projects, setProjects] = useState<ProjectWithTodayTime[]>([]);
  const [loading, setLoading] = useState(true);

  const loadProjects = async () => {
    try {
      setLoading(true);
      const projectsData = await getProjects();
      
      // Load today's time for each project
      const projectsWithTime = await Promise.all(
        projectsData.map(async (project) => {
          try {
            const todayTime = project.id ? await getTodayTime(project.id) : 0;
            return { ...project, todayTime };
          } catch (error) {
            console.error(`Failed to load today time for project ${project.id}:`, error);
            return { ...project, todayTime: 0 };
          }
        })
      );
      
      setProjects(projectsWithTime);
    } catch (error) {
      console.error("Failed to load projects:", error);
      toast.error("Failed to load projects");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProjects();
  }, []);

  const createNewProject = async (project: Omit<Project, "id" | "created_at">) => {
    try {
      const id = await createProject(project.name, project.color, project.daily_limit_minutes);
      await loadProjects();
      toast.success("Project created");
      return id;
    } catch (error) {
      console.error("Failed to create project:", error);
      toast.error("Failed to create project");
      throw error;
    }
  };

  const updateExistingProject = async (id: number, updates: Partial<Project>) => {
    try {
      // Get the current project to merge with updates
      const current = projects.find(p => p.id === id);
      if (!current) throw new Error("Project not found");
      
      await updateProject(
        id,
        updates.name ?? current.name,
        updates.color ?? current.color,
        updates.daily_limit_minutes ?? current.daily_limit_minutes
      );
      await loadProjects();
      toast.success("Project updated");
    } catch (error) {
      console.error("Failed to update project:", error);
      toast.error("Failed to update project");
      throw error;
    }
  };

  const deleteExistingProject = async (id: number) => {
    try {
      await deleteProject(id);
      await loadProjects();
      toast.success("Project deleted");
    } catch (error) {
      console.error("Failed to delete project:", error);
      toast.error("Failed to delete project");
      throw error;
    }
  };

  const refreshProjects = async () => {
    await loadProjects();
  };

  const getProjectById = (id: number) => {
    return projects.find((p) => p.id === id);
  };

  return (
    <ProjectsContext.Provider
      value={{
        projects,
        loading,
        createNewProject,
        updateExistingProject,
        deleteExistingProject,
        refreshProjects,
        getProjectById,
      }}
    >
      {children}
    </ProjectsContext.Provider>
  );
}

export function useProjects() {
  const context = useContext(ProjectsContext);
  if (!context) {
    throw new Error("useProjects must be used within ProjectsProvider");
  }
  return context;
}


import { useState, useRef, useEffect } from "react";
import { ChevronDown, Search, Settings } from "lucide-react";
import { useProjects } from "../../contexts/ProjectsContext";
import { useTimer } from "../../contexts/TimerContext";
import { useUIState } from "../../contexts/UIStateContext";

export default function ProjectSelector() {
  const { projects } = useProjects();
  const { state, updateProjectId } = useTimer();
  const { openModal } = useUIState();
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const dropdownRef = useRef<HTMLDivElement>(null);

  const selectedProject = projects.find((p) => p.id === state.projectId);

  const filteredProjects = projects.filter((project) =>
    project.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
        setSearchTerm("");
      }
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen]);

  const handleSelectProject = (projectId: number | null) => {
    updateProjectId(projectId);
    setIsOpen(false);
    setSearchTerm("");
  };

  const handleManageProjects = () => {
    setIsOpen(false);
    openModal("projects");
  };

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-3 py-1.5 rounded-md border border-gray-200 hover:bg-gray-50 transition-colors"
        disabled={state.status === "running"}
      >
        {selectedProject ? (
          <>
            <div
              className="w-3 h-3 rounded-full"
              style={{ backgroundColor: selectedProject.color || "#9CA3AF" }}
            />
            <span className="text-sm font-medium">{selectedProject.name}</span>
          </>
        ) : (
          <span className="text-sm text-gray-500">No project</span>
        )}
        <ChevronDown className="w-4 h-4 text-gray-400" />
      </button>

      {isOpen && (
        <div className="absolute top-full left-0 mt-2 w-72 bg-white rounded-lg shadow-lg border border-gray-200 py-2 z-50">
          {/* Search */}
          <div className="px-3 pb-2">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search projects..."
                className="w-full pl-9 pr-3 py-1.5 text-sm border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-toggl-purple"
                autoFocus
              />
            </div>
          </div>

          {/* No project option */}
          <button
            onClick={() => handleSelectProject(null)}
            className={`w-full px-3 py-2 text-left text-sm hover:bg-gray-50 flex items-center gap-2 ${
              !selectedProject ? "bg-gray-100" : ""
            }`}
          >
            <div className="w-3 h-3 rounded-full bg-gray-400" />
            <span>No project</span>
          </button>

          <div className="border-t border-gray-100 my-1" />

          {/* Projects list */}
          <div className="max-h-64 overflow-y-auto">
            {filteredProjects.length > 0 ? (
              filteredProjects.map((project) => (
                <button
                  key={project.id}
                  onClick={() => handleSelectProject(project.id!)}
                  className={`w-full px-3 py-2 text-left text-sm hover:bg-gray-50 flex items-center gap-2 ${
                    selectedProject?.id === project.id ? "bg-gray-100" : ""
                  }`}
                >
                  <div
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: project.color || "#9CA3AF" }}
                  />
                  <span className="flex-1">{project.name}</span>
                  {project.todayTime !== undefined && project.todayTime > 0 && (
                    <span className="text-xs text-gray-500">
                      {Math.floor(project.todayTime / 60)}m
                    </span>
                  )}
                </button>
              ))
            ) : (
              <div className="px-3 py-2 text-sm text-gray-500 text-center">
                No projects found
              </div>
            )}
          </div>

          <div className="border-t border-gray-100 mt-1" />

          {/* Manage projects */}
          <button
            onClick={handleManageProjects}
            className="w-full px-3 py-2 text-left text-sm hover:bg-gray-50 flex items-center gap-2 text-toggl-purple"
          >
            <Settings className="w-4 h-4" />
            <span>Manage projects...</span>
          </button>
        </div>
      )}
    </div>
  );
}


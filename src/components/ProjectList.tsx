import { Plus, Edit2, Trash2, Clock } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { createProject, updateProject, deleteProject, getTodayTime } from "../lib/db";
import type { Project } from "../lib/db";
import { formatTimeShort } from "../lib/utils";

interface ProjectListProps {
  projects: Project[];
  onRefresh: () => void;
}

export default function ProjectList({ projects, onRefresh }: ProjectListProps) {
  const [isAdding, setIsAdding] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [name, setName] = useState("");
  const [color, setColor] = useState("#3b82f6");
  const [dailyLimit, setDailyLimit] = useState("");
  const [todayTimes, setTodayTimes] = useState<Record<number, number>>({});

  const colors = [
    "#3b82f6", // blue
    "#ef4444", // red
    "#10b981", // green
    "#f59e0b", // amber
    "#8b5cf6", // purple
    "#ec4899", // pink
    "#06b6d4", // cyan
  ];

  const loadTodayTime = async (projectId: number) => {
    try {
      const time = await getTodayTime(projectId);
      setTodayTimes((prev) => ({ ...prev, [projectId]: time }));
    } catch (error) {
      console.error("Failed to load today time:", error);
    }
  };

  const handleAdd = async () => {
    if (!name.trim()) {
      toast.error("Project name is required");
      return;
    }

    try {
      await createProject(
        name,
        color,
        dailyLimit ? Number(dailyLimit) : undefined
      );
      toast.success("Project created");
      setName("");
      setColor("#3b82f6");
      setDailyLimit("");
      setIsAdding(false);
      onRefresh();
    } catch (error) {
      console.error("Failed to create project:", error);
      toast.error("Failed to create project");
    }
  };

  const handleEdit = (project: Project) => {
    setEditingId(project.id!);
    setName(project.name);
    setColor(project.color || "#3b82f6");
    setDailyLimit(project.daily_limit_minutes?.toString() || "");
  };

  const handleUpdate = async () => {
    if (!editingId || !name.trim()) return;

    try {
      await updateProject(
        editingId,
        name,
        color,
        dailyLimit ? Number(dailyLimit) : undefined
      );
      toast.success("Project updated");
      setEditingId(null);
      setName("");
      setColor("#3b82f6");
      setDailyLimit("");
      onRefresh();
    } catch (error) {
      console.error("Failed to update project:", error);
      toast.error("Failed to update project");
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Are you sure you want to delete this project?")) return;

    try {
      await deleteProject(id);
      toast.success("Project deleted");
      onRefresh();
    } catch (error) {
      console.error("Failed to delete project:", error);
      toast.error("Failed to delete project");
    }
  };

  const handleCancel = () => {
    setIsAdding(false);
    setEditingId(null);
    setName("");
    setColor("#3b82f6");
    setDailyLimit("");
  };

  const getProgressPercentage = (project: Project): number => {
    if (!project.daily_limit_minutes || !project.id) return 0;
    const todaySeconds = todayTimes[project.id] || 0;
    const todayMinutes = todaySeconds / 60;
    return (todayMinutes / project.daily_limit_minutes) * 100;
  };

  // Load today times for all projects
  useState(() => {
    projects.forEach((project) => {
      if (project.id && project.daily_limit_minutes) {
        loadTodayTime(project.id);
      }
    });
  });

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-800">Projects</h2>
        {!isAdding && !editingId && (
          <button
            onClick={() => setIsAdding(true)}
            className="flex items-center gap-2 px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg font-medium transition-colors"
          >
            <Plus className="w-4 h-4" />
            New Project
          </button>
        )}
      </div>

      {/* Add/Edit Form */}
      {(isAdding || editingId) && (
        <div className="bg-gray-50 p-4 rounded-lg space-y-3">
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Project name"
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            autoFocus
          />

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Color
            </label>
            <div className="flex gap-2">
              {colors.map((c) => (
                <button
                  key={c}
                  onClick={() => setColor(c)}
                  className={`w-8 h-8 rounded-full transition-all ${
                    color === c ? "ring-2 ring-gray-800 ring-offset-2" : ""
                  }`}
                  style={{ backgroundColor: c }}
                />
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Daily limit (minutes, optional)
            </label>
            <input
              type="number"
              value={dailyLimit}
              onChange={(e) => setDailyLimit(e.target.value)}
              placeholder="E.g., 240 (4 hours)"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="flex gap-2">
            <button
              onClick={editingId ? handleUpdate : handleAdd}
              className="flex-1 px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg font-medium transition-colors"
            >
              {editingId ? "Update" : "Create"}
            </button>
            <button
              onClick={handleCancel}
              className="px-4 py-2 bg-gray-300 hover:bg-gray-400 text-gray-800 rounded-lg font-medium transition-colors"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Projects List */}
      <div className="space-y-2">
        {projects.length === 0 ? (
          <p className="text-center text-gray-500 py-8">
            No projects created yet
          </p>
        ) : (
          projects.map((project) => {
            const progress = getProgressPercentage(project);
            const isNearLimit = progress >= 80 && progress < 100;
            const isOverLimit = progress >= 100;
            const todaySeconds = todayTimes[project.id!] || 0;

            return (
              <div
                key={project.id}
                className="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-3 flex-1">
                    <div
                      className="w-4 h-4 rounded-full mt-1 flex-shrink-0"
                      style={{ backgroundColor: project.color || "#3b82f6" }}
                    />
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-800">
                        {project.name}
                      </h3>
                      
                      {project.daily_limit_minutes && (
                        <div className="mt-2 space-y-1">
                          <div className="flex items-center justify-between text-sm">
                            <span className="text-gray-600 flex items-center gap-1">
                              <Clock className="w-3 h-3" />
                              Today: {formatTimeShort(todaySeconds)}
                            </span>
                            <span className={`font-medium ${
                              isOverLimit
                                ? "text-red-600"
                                : isNearLimit
                                ? "text-yellow-600"
                                : "text-gray-600"
                            }`}>
                              Limit: {formatTimeShort(project.daily_limit_minutes * 60)}
                            </span>
                          </div>
                          
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div
                              className={`h-2 rounded-full transition-all ${
                                isOverLimit
                                  ? "bg-red-500"
                                  : isNearLimit
                                  ? "bg-yellow-500"
                                  : "bg-green-500"
                              }`}
                              style={{ width: `${Math.min(progress, 100)}%` }}
                            />
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <button
                      onClick={() => handleEdit(project)}
                      className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                    >
                      <Edit2 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleDelete(project.id!)}
                      className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}


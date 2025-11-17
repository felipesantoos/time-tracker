import { AlertTriangle } from "lucide-react";
import { useTimer } from "../../contexts/TimerContext";
import { useTimeEntries } from "../../contexts/TimeEntriesContext";
import { useProjects } from "../../contexts/ProjectsContext";

export default function LimitWarningBadge() {
  const { state } = useTimer();
  const { getProjectTimeToday } = useTimeEntries();
  const { getProjectById } = useProjects();

  if (!state.projectId) return null;

  const project = getProjectById(state.projectId);
  if (!project || !project.daily_limit_minutes) return null;

  const todaySeconds = getProjectTimeToday(state.projectId) + (state.status === "running" ? state.seconds : 0);
  const limitSeconds = project.daily_limit_minutes * 60;

  if (todaySeconds < limitSeconds) return null;

  return (
    <div className="flex items-center gap-2 text-red-600 bg-red-50 px-3 py-1 rounded-md">
      <AlertTriangle className="w-4 h-4" />
      <span className="text-xs font-medium">
        Daily limit reached for {project.name}
      </span>
    </div>
  );
}


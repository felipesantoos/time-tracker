import { useTimer } from "../../contexts/TimerContext";
import { useTimeEntries } from "../../contexts/TimeEntriesContext";
import { useProjects } from "../../contexts/ProjectsContext";
import { formatTime } from "../../lib/utils";

export default function ProjectLimitIndicator() {
  const { state } = useTimer();
  const { getProjectTimeToday } = useTimeEntries();
  const { getProjectById } = useProjects();

  if (!state.projectId) return null;

  const project = getProjectById(state.projectId);
  if (!project || !project.daily_limit_minutes) return null;

  const todaySeconds = getProjectTimeToday(state.projectId) + (state.status === "running" ? state.seconds : 0);
  const limitSeconds = project.daily_limit_minutes * 60;
  const percentage = (todaySeconds / limitSeconds) * 100;

  let colorClass = "text-gray-700";
  let dotColor = project.color || "#9CA3AF";

  if (percentage >= 100) {
    colorClass = "text-red-600";
    dotColor = "#DC2626";
  } else if (percentage >= 80) {
    colorClass = "text-amber-600";
    dotColor = "#D97706";
  }

  return (
    <div className={`flex items-center gap-2 ${colorClass}`}>
      <div className="w-2 h-2 rounded-full" style={{ backgroundColor: dotColor }} />
      <span>
        <span className="font-medium">{project.name}:</span>{" "}
        <span className="font-semibold">{formatTime(todaySeconds)}</span> /{" "}
        {formatTime(limitSeconds)}
      </span>
    </div>
  );
}


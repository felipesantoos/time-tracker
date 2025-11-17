import { useTimer } from "../../contexts/TimerContext";
import { useTimeEntries } from "../../contexts/TimeEntriesContext";
import { useProjects } from "../../contexts/ProjectsContext";

export default function StatusIndicator() {
  const { state } = useTimer();
  const { getProjectTimeToday } = useTimeEntries();
  const { getProjectById } = useProjects();

  // Determine status color
  let statusColor = "bg-gray-400"; // idle
  let statusTitle = "Idle";

  if (state.status === "running") {
    if (state.sessionType === "work" || state.sessionType === "stopwatch") {
      statusColor = "bg-emerald-500"; // running
      statusTitle = "Running";
    } else {
      statusColor = "bg-amber-500"; // break
      statusTitle = "Break";
    }
  } else if (state.status === "paused") {
    statusColor = "bg-amber-500"; // paused
    statusTitle = "Paused";
  }

  // Check if over daily limit
  if (state.projectId && state.status === "running") {
    const project = getProjectById(state.projectId);
    if (project?.daily_limit_minutes) {
      const todaySeconds = getProjectTimeToday(state.projectId);
      const limitSeconds = project.daily_limit_minutes * 60;
      if (todaySeconds >= limitSeconds) {
        statusColor = "bg-red-500"; // over limit
        statusTitle = "Over limit";
      }
    }
  }

  return (
    <div 
      className={`w-2.5 h-2.5 rounded-full ${statusColor} ${
        state.status === "running" ? "animate-pulse" : ""
      }`}
      title={statusTitle}
    />
  );
}


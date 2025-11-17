import { useTimer } from "../../contexts/TimerContext";
import { useTimeEntries } from "../../contexts/TimeEntriesContext";
import { useProjects } from "../../contexts/ProjectsContext";
import { formatTime } from "../../lib/utils";

export default function ProjectLimitProgress() {
  const { state } = useTimer();
  const { getProjectTimeToday } = useTimeEntries();
  const { getProjectById } = useProjects();

  if (!state.projectId) return null;

  const project = getProjectById(state.projectId);
  if (!project || !project.daily_limit_minutes) return null;

  const todaySeconds = getProjectTimeToday(state.projectId) + (state.status === "running" ? state.seconds : 0);
  const limitSeconds = project.daily_limit_minutes * 60;
  const percentage = Math.min((todaySeconds / limitSeconds) * 100, 100);

  let barColor = "bg-black"; // normal
  let textColor = "text-black";

  if (percentage >= 100) {
    barColor = "bg-black"; // over limit
    textColor = "text-black";
  } else if (percentage >= 80) {
    barColor = "bg-black/80"; // warning
    textColor = "text-black/80";
  }

  return (
    <div>
      <div className="flex items-center justify-between text-sm mb-2">
        <span className={`font-medium ${textColor}`}>
          {formatTime(todaySeconds)} of {formatTime(limitSeconds)} today on {project.name}
        </span>
        <span className={`font-semibold ${textColor}`}>
          {Math.round(percentage)}%
        </span>
      </div>

      <div className="w-full h-2 bg-black/10 rounded-full overflow-hidden">
        <div
          className={`h-full ${barColor} transition-all duration-300 ease-out`}
          style={{ width: `${percentage}%` }}
        />
      </div>

      {percentage >= 100 && (
        <div className="mt-2 text-sm text-black/80 text-center">
          ⚠️ Daily limit reached for this project
        </div>
      )}
    </div>
  );
}


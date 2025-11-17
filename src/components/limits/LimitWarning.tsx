import { AlertTriangle, X } from "lucide-react";
import { useTimer } from "../../contexts/TimerContext";
import { useTimeEntries } from "../../contexts/TimeEntriesContext";
import { useProjects } from "../../contexts/ProjectsContext";

interface LimitWarningProps {
  onDismiss: () => void;
}

export default function LimitWarning({ onDismiss }: LimitWarningProps) {
  const { state, pause } = useTimer();
  const { getProjectTimeToday } = useTimeEntries();
  const { getProjectById } = useProjects();

  if (!state.projectId || state.status !== "running") return null;

  const project = getProjectById(state.projectId);
  if (!project || !project.daily_limit_minutes) return null;

  const todaySeconds = getProjectTimeToday(state.projectId) + state.seconds;
  const limitSeconds = project.daily_limit_minutes * 60;
  const percentage = (todaySeconds / limitSeconds) * 100;

  if (percentage < 100) return null;

  const handlePauseTimer = () => {
    pause();
    onDismiss();
  };

  return (
    <div className="fixed top-20 right-6 z-50 w-96 bg-red-50 border-2 border-red-500 rounded-lg shadow-lg p-4 animate-slide-in-right">
      <div className="flex items-start gap-3">
        <div className="flex-shrink-0">
          <AlertTriangle className="w-6 h-6 text-red-600" />
        </div>
        
        <div className="flex-1">
          <h3 className="text-sm font-semibold text-red-900 mb-1">
            Daily Limit Reached
          </h3>
          <p className="text-sm text-red-700 mb-3">
            You've reached your daily limit of {project.daily_limit_minutes} minutes for <strong>{project.name}</strong>.
          </p>
          
          <div className="flex items-center gap-2">
            <button
              onClick={handlePauseTimer}
              className="px-3 py-1.5 text-sm bg-red-600 text-white rounded-md hover:bg-red-700 transition-colors"
            >
              Pause Timer
            </button>
            <button
              onClick={onDismiss}
              className="px-3 py-1.5 text-sm text-red-700 hover:bg-red-100 rounded-md transition-colors"
            >
              Continue Anyway
            </button>
          </div>
        </div>

        <button
          onClick={onDismiss}
          className="flex-shrink-0 p-1 text-red-600 hover:bg-red-100 rounded transition-colors"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}


import { useEffect } from "react";
import { useTimer } from "../contexts/TimerContext";
import { useTimeEntries } from "../contexts/TimeEntriesContext";
import { useProjects } from "../contexts/ProjectsContext";
import { useSettings } from "../contexts/SettingsContext";
import { toast } from "sonner";

export function useDailyLimits() {
  const { state, pause } = useTimer();
  const { getProjectTimeToday } = useTimeEntries();
  const { getProjectById } = useProjects();
  const { settings } = useSettings();

  useEffect(() => {
    if (!state.projectId || state.status !== "running") return;

    const project = getProjectById(state.projectId);
    if (!project || !project.daily_limit_minutes) return;

    const checkInterval = setInterval(() => {
      const todaySeconds = getProjectTimeToday(state.projectId!) + state.seconds;
      const limitSeconds = project.daily_limit_minutes! * 60;
      const percentage = (todaySeconds / limitSeconds) * 100;

      // Warning at 80%
      if (percentage >= 80 && percentage < 85) {
        toast.warning(`You're at ${Math.round(percentage)}% of your daily limit for ${project.name}`, {
          id: `limit-warning-${state.projectId}`,
          duration: 5000,
        });
      }

      // Limit reached
      if (percentage >= 100) {
        toast.error(`Daily limit reached for ${project.name}!`, {
          id: `limit-reached-${state.projectId}`,
          duration: Infinity,
        });

        // Auto-pause if enabled in settings (would need to add this setting)
        // For now, just show the warning
        // if (settings.autoPauseOnLimit) {
        //   pause();
        // }
      }
    }, 10000); // Check every 10 seconds

    return () => clearInterval(checkInterval);
  }, [state.projectId, state.status, state.seconds, getProjectTimeToday, getProjectById, pause, settings]);
}


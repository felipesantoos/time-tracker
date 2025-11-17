import { useTimer } from "../../contexts/TimerContext";
import { useSettings } from "../../contexts/SettingsContext";
import { formatTime } from "../../lib/utils";
import { cn } from "@/lib/utils";

export default function TimerDisplay() {
  const { state } = useTimer();
  const { settings } = useSettings();

  // Get session info
  let sessionInfo = "Elapsed time";
  let targetDuration = 0;

  if (state.sessionType !== "stopwatch") {
    const { pomodoro } = settings;
    
    if (state.sessionType === "work") {
      sessionInfo = `Work session • ${pomodoro.workDuration}:00 / ${pomodoro.workDuration}:00`;
      targetDuration = pomodoro.workDuration * 60;
    } else if (state.sessionType === "short_break") {
      sessionInfo = `Short break • ${pomodoro.shortBreakDuration}:00 / ${pomodoro.shortBreakDuration}:00`;
      targetDuration = pomodoro.shortBreakDuration * 60;
    } else if (state.sessionType === "long_break") {
      sessionInfo = `Long break • ${pomodoro.longBreakDuration}:00 / ${pomodoro.longBreakDuration}:00`;
      targetDuration = pomodoro.longBreakDuration * 60;
    }

    if (targetDuration > 0) {
      const elapsed = Math.min(state.seconds, targetDuration);
      sessionInfo = `${state.sessionType === "work" ? "Work session" : "Break"} • ${formatTime(elapsed)} / ${formatTime(targetDuration)}`;
    }
  }

  // Determine color based on status - black and white
  const getTextColor = () => {
    if (state.status === "idle") return "text-black/40";
    if (state.status === "paused") return "text-black/60";
    if (state.status === "running") {
      return "text-black";
    }
    return "text-black";
  };

  return (
    <div className="text-center">
      <div className={cn(
        "text-7xl font-mono font-bold tabular-nums transition-colors",
        getTextColor(),
        state.status === "running" && "animate-pulse"
      )}>
        {formatTime(state.seconds)}
      </div>
      <div className="text-sm text-black/60 mt-4">
        {sessionInfo}
      </div>
    </div>
  );
}

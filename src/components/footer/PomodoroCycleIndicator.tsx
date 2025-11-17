import { useTimer } from "../../contexts/TimerContext";
import { useSettings } from "../../contexts/SettingsContext";
import { formatTime } from "../../lib/utils";

export default function PomodoroCycleIndicator() {
  const { state } = useTimer();
  const { settings } = useSettings();

  // Only show for Pomodoro sessions
  if (state.sessionType === "stopwatch" || state.status === "idle") return null;

  let sessionLabel = "Work";
  let targetDuration = settings.pomodoro.workDuration * 60;

  if (state.sessionType === "short_break") {
    sessionLabel = "Short Break";
    targetDuration = settings.pomodoro.shortBreakDuration * 60;
  } else if (state.sessionType === "long_break") {
    sessionLabel = "Long Break";
    targetDuration = settings.pomodoro.longBreakDuration * 60;
  }

  const remaining = Math.max(0, targetDuration - state.seconds);

  return (
    <div className="flex items-center gap-2 text-gray-700">
      <div className={`w-2 h-2 rounded-full ${
        state.sessionType === "work" ? "bg-emerald-500" : "bg-amber-500"
      }`} />
      <span>
        <span className="font-medium">Pomodoro:</span>{" "}
        <span className="font-semibold">{formatTime(remaining)}</span> remaining ({sessionLabel})
      </span>
    </div>
  );
}


import { useEffect, useRef } from "react";
import { useTimer } from "../contexts/TimerContext";
import { useSettings } from "../contexts/SettingsContext";
import {
  notifyWorkSessionEnd,
  notifyBreakEnd,
  notifyPomodoroComplete,
} from "../utils/notifications";

export function useNotifications() {
  const { state } = useTimer();
  const { settings } = useSettings();
  const previousSeconds = useRef(0);
  const notifiedForSession = useRef(false);

  useEffect(() => {
    // Reset notification flag when session changes
    if (state.status === "idle") {
      notifiedForSession.current = false;
    }
  }, [state.status]);

  useEffect(() => {
    if (state.status !== "running" || state.sessionType === "stopwatch") {
      previousSeconds.current = state.seconds;
      return;
    }

    const { pomodoro, notifications } = settings;
    
    // Determine target duration based on session type
    let targetDuration = 0;
    if (state.sessionType === "work") {
      targetDuration = pomodoro.workDuration * 60;
    } else if (state.sessionType === "short_break") {
      targetDuration = pomodoro.shortBreakDuration * 60;
    } else if (state.sessionType === "long_break") {
      targetDuration = pomodoro.longBreakDuration * 60;
    }

    // Check if we just completed a session
    if (
      targetDuration > 0 &&
      state.seconds >= targetDuration &&
      previousSeconds.current < targetDuration &&
      !notifiedForSession.current
    ) {
      notifiedForSession.current = true;

      if (state.sessionType === "work") {
        notifyWorkSessionEnd(notifications.enabled, notifications.playSound);
        notifyPomodoroComplete(
          state.pomodoroCount + 1,
          notifications.enabled,
          notifications.playSound
        );
      } else {
        notifyBreakEnd(
          state.description,
          notifications.enabled,
          notifications.playSound
        );
      }
    }

    previousSeconds.current = state.seconds;
  }, [state.seconds, state.status, state.sessionType, state.description, state.pomodoroCount, settings]);
}


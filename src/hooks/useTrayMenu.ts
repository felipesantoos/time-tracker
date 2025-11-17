import { useEffect } from "react";
import { listen } from "@tauri-apps/api/event";
import { useTimer } from "../contexts/TimerContext";
import { useTimeEntries } from "../contexts/TimeEntriesContext";
import { invoke } from "@tauri-apps/api/core";

export function useTrayMenu() {
  const { state, start, pause, resume, stop } = useTimer();
  const { entries, getProjectTimeToday } = useTimeEntries();

  // Listen to tray events
  useEffect(() => {
    const unlistenStart = listen("tray-start-stop-timer", () => {
      if (state.status === "idle") {
        start(state.description, state.projectId);
      } else if (state.status === "running") {
        pause();
      } else if (state.status === "paused") {
        resume();
      }
    });

    const unlistenContinue = listen<string>("tray-continue-entry", (event) => {
      // Extract entry ID from event
      const entryId = event.payload.replace("recent_", "");
      console.log("Continue entry from tray:", entryId);
      // TODO: Implement continue logic
    });

    return () => {
      unlistenStart.then((fn) => fn());
      unlistenContinue.then((fn) => fn());
    };
  }, [state, start, pause, resume, stop]);

  // Update tray menu when timer state changes
  useEffect(() => {
    const updateTrayMenu = async () => {
      try {
        // Format today's total
        const todaySeconds = state.projectId 
          ? getProjectTimeToday(state.projectId) + (state.status === "running" ? state.seconds : 0)
          : 0;
        const hours = Math.floor(todaySeconds / 3600);
        const minutes = Math.floor((todaySeconds % 3600) / 60);
        const todayText = `Today: ${hours}h ${minutes}m`;

        // Timer button text
        let timerText = "▶ Start Timer";
        if (state.status === "running") {
          const mins = Math.floor(state.seconds / 60);
          const secs = state.seconds % 60;
          timerText = `⏸ Pause (${mins}:${secs.toString().padStart(2, "0")})`;
        } else if (state.status === "paused") {
          timerText = "▶ Resume Timer";
        }

        // Get recent entries
        const recentEntries = entries
          .filter((s: any) => s.ended_at)
          .sort((a: any, b: any) => (b.ended_at || 0) - (a.ended_at || 0))
          .slice(0, 3)
          .map((s: any) => {
            const duration = s.duration_seconds || 0;
            const mins = Math.floor(duration / 60);
            return `${s.description || "No description"} (${mins}m)`;
          });

        await invoke("update_tray_menu", {
          timerText,
          todayText,
          recentEntries: recentEntries.length > 0 ? recentEntries : ["No entries yet"],
        });
      } catch (error) {
        console.error("Failed to update tray menu:", error);
      }
    };

    updateTrayMenu();
    // Update every second when timer is running
    const interval = state.status === "running" 
      ? setInterval(updateTrayMenu, 1000)
      : null;

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [state, entries, getProjectTimeToday]);
}


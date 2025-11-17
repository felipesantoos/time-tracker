import { useEffect } from "react";
import { useTimer } from "../contexts/TimerContext";
import { useUIState } from "../contexts/UIStateContext";

export function useKeyboardShortcuts() {
  const { state, start, pause, resume, stop } = useTimer();
  const { openModal, closeModal, uiState } = useUIState();

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const isMac = navigator.platform.toUpperCase().indexOf('MAC') >= 0;
      const modKey = isMac ? event.metaKey : event.ctrlKey;

      // Ignore if user is typing in an input
      const target = event.target as HTMLElement;
      if (
        target.tagName === "INPUT" ||
        target.tagName === "TEXTAREA" ||
        target.isContentEditable
      ) {
        // Allow Cmd+, for settings even in input
        if (modKey && event.key === ",") {
          event.preventDefault();
          openModal("settings");
        }
        return;
      }

      // Space: Start/Pause/Resume timer
      if (event.code === "Space") {
        event.preventDefault();
        if (state.status === "idle") {
          start(state.description, state.projectId);
        } else if (state.status === "running") {
          pause();
        } else if (state.status === "paused") {
          resume();
        }
        return;
      }

      // Cmd/Ctrl + .: Stop timer
      if (modKey && event.key === ".") {
        event.preventDefault();
        if (state.status !== "idle") {
          stop();
        }
        return;
      }

      // Cmd/Ctrl + ,: Settings
      if (modKey && event.key === ",") {
        event.preventDefault();
        openModal("settings");
        return;
      }

      // Cmd/Ctrl + P: Projects
      if (modKey && event.key === "p") {
        event.preventDefault();
        openModal("projects");
        return;
      }

      // Cmd/Ctrl + 1/2/3: Switch views
      // (Commented out since setActiveView is from UIStateContext)
      // if (modKey && event.key >= "1" && event.key <= "3") {
      //   event.preventDefault();
      //   const views = ["today", "week", "projects"] as const;
      //   const viewIndex = parseInt(event.key) - 1;
      //   if (uiState.activeModal) {
      //     closeModal();
      //   }
      //   setActiveView(views[viewIndex]);
      //   return;
      // }

      // Escape: Close modals
      if (event.key === "Escape") {
        if (uiState.activeModal) {
          event.preventDefault();
          closeModal();
        }
        return;
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [state, start, pause, resume, stop, openModal, closeModal, uiState]);
}


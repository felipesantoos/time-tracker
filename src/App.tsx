import { Toaster } from "sonner";
import MainLayout from "./layouts/MainLayout";
import TimeEntriesPanel from "./components/entries/TimeEntriesPanel";
import { useUIState } from "./contexts/UIStateContext";
import { useEffect, useState } from "react";
import { useSettings } from "./contexts/SettingsContext";
import { useDailyLimits } from "./hooks/useDailyLimits";
import { useNotifications } from "./hooks/useNotifications";
import { useKeyboardShortcuts } from "./hooks/useKeyboardShortcuts";
import { useTrayMenu } from "./hooks/useTrayMenu";
import LimitWarning from "./components/limits/LimitWarning";

import ProjectsModal from "./components/modals/ProjectsModal";
import SettingsModal from "./components/modals/SettingsModal";
import OnboardingModal from "./components/modals/OnboardingModal";

function App() {
  const { uiState, openModal } = useUIState();
  const { settings } = useSettings();
  const [showLimitWarning, setShowLimitWarning] = useState(false);

  // Daily limits monitoring
  useDailyLimits();
  
  // Notifications for timer/pomodoro
  useNotifications();
  
  // Global keyboard shortcuts
  useKeyboardShortcuts();
  
  // Tray menu integration
  useTrayMenu();

  // Check if onboarding is needed
  useEffect(() => {
    const onboardingCompleted = localStorage.getItem("onboarding_completed");
    if (!onboardingCompleted) {
      openModal("onboarding");
    }
  }, [openModal]);

  // Apply theme
  useEffect(() => {
    if (settings.theme === "dark" || (settings.theme === "system" && window.matchMedia("(prefers-color-scheme: dark)").matches)) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [settings.theme]);

  return (
    <>
      <Toaster position="top-right" richColors />
      {showLimitWarning && <LimitWarning onDismiss={() => setShowLimitWarning(false)} />}
      
      <MainLayout>
        {uiState.activeView === "today" && (
          <TimeEntriesPanel />
        )}

        {uiState.activeView === "week" && (
          <div className="flex-1 p-8">
            <div className="max-w-4xl mx-auto">
              <div className="text-center py-16 text-muted">
                <p className="text-lg font-medium">Week view coming soon</p>
                <p className="text-sm mt-2">Track your time across the week</p>
              </div>
            </div>
          </div>
        )}

        {uiState.activeView === "projects" && (
          <div className="flex-1 p-8">
            <div className="max-w-4xl mx-auto">
              <div className="text-center py-16 text-muted">
                <p className="text-lg font-medium">Projects view coming soon</p>
                <p className="text-sm mt-2">Manage and view all your projects</p>
              </div>
            </div>
          </div>
        )}
      </MainLayout>

      {/* Modals */}
      {uiState.activeModal === "projects" && <ProjectsModal />}
      {uiState.activeModal === "settings" && <SettingsModal />}
      {uiState.activeModal === "onboarding" && <OnboardingModal />}
    </>
  );
}

export default App;

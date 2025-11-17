import { ReactNode } from "react";
import { SettingsProvider } from "./SettingsContext";
import { ProjectsProvider } from "./ProjectsContext";
import { TimeEntriesProvider } from "./TimeEntriesContext";
import { TimerProvider } from "./TimerContext";
import { UIStateProvider } from "./UIStateContext";

export function AppProviders({ children }: { children: ReactNode }) {
  return (
    <SettingsProvider>
      <UIStateProvider>
        <ProjectsProvider>
          <TimeEntriesProvider>
            <TimerProvider>
              {children}
            </TimerProvider>
          </TimeEntriesProvider>
        </ProjectsProvider>
      </UIStateProvider>
    </SettingsProvider>
  );
}


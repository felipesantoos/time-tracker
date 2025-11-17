import { createContext, useContext, useState, useEffect, ReactNode } from "react";

export interface PomodoroSettings {
  workDuration: number; // minutes
  shortBreakDuration: number;
  longBreakDuration: number;
  longBreakInterval: number; // every N sessions
  autoStartWork: boolean;
  autoStartBreak: boolean;
}

export interface NotificationSettings {
  enabled: boolean;
  showOnlyWhenInBackground: boolean;
  playSound: boolean;
  volume: number; // 0-100
}

export interface Settings {
  theme: "light" | "dark" | "system";
  timeFormat: "HH:MM:SS" | "Hh Mm";
  compactMode: boolean;
  defaultView: "today" | "week" | "projects";
  defaultMode: "stopwatch" | "pomodoro";
  alwaysOnTop: boolean;
  startAtLogin: boolean;
  pomodoro: PomodoroSettings;
  notifications: NotificationSettings;
}

const defaultSettings: Settings = {
  theme: "dark",
  timeFormat: "HH:MM:SS",
  compactMode: false,
  defaultView: "today",
  defaultMode: "stopwatch",
  alwaysOnTop: false,
  startAtLogin: false,
  pomodoro: {
    workDuration: 25,
    shortBreakDuration: 5,
    longBreakDuration: 15,
    longBreakInterval: 4,
    autoStartWork: false,
    autoStartBreak: false,
  },
  notifications: {
    enabled: true,
    showOnlyWhenInBackground: false,
    playSound: true,
    volume: 50,
  },
};

interface SettingsContextType {
  settings: Settings;
  updateSettings: (updates: Partial<Settings>) => Promise<void>;
  updatePomodoroSettings: (updates: Partial<PomodoroSettings>) => Promise<void>;
  updateNotificationSettings: (updates: Partial<NotificationSettings>) => Promise<void>;
  resetToDefaults: () => Promise<void>;
}

const SettingsContext = createContext<SettingsContextType | undefined>(undefined);

export function SettingsProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useState<Settings>(defaultSettings);

  // Load settings from localStorage on mount
  useEffect(() => {
    const loadSettings = () => {
      try {
        const stored = localStorage.getItem("timetracker_settings");
        if (stored) {
          const parsed = JSON.parse(stored);
          setSettings({ ...defaultSettings, ...parsed });
        }
      } catch (error) {
        console.error("Failed to load settings:", error);
      }
    };
    loadSettings();
  }, []);

  const saveSettings = (newSettings: Settings) => {
    try {
      localStorage.setItem("timetracker_settings", JSON.stringify(newSettings));
      setSettings(newSettings);
    } catch (error) {
      console.error("Failed to save settings:", error);
      throw error;
    }
  };

  const updateSettings = async (updates: Partial<Settings>) => {
    const newSettings = { ...settings, ...updates };
    saveSettings(newSettings);
  };

  const updatePomodoroSettings = async (updates: Partial<PomodoroSettings>) => {
    const newSettings = {
      ...settings,
      pomodoro: { ...settings.pomodoro, ...updates },
    };
    saveSettings(newSettings);
  };

  const updateNotificationSettings = async (updates: Partial<NotificationSettings>) => {
    const newSettings = {
      ...settings,
      notifications: { ...settings.notifications, ...updates },
    };
    saveSettings(newSettings);
  };

  const resetToDefaults = async () => {
    saveSettings(defaultSettings);
  };

  return (
    <SettingsContext.Provider
      value={{
        settings,
        updateSettings,
        updatePomodoroSettings,
        updateNotificationSettings,
        resetToDefaults,
      }}
    >
      {children}
    </SettingsContext.Provider>
  );
}

export function useSettings() {
  const context = useContext(SettingsContext);
  if (!context) {
    throw new Error("useSettings must be used within SettingsProvider");
  }
  return context;
}


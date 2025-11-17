import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { getRecentSessions, type TimeSession } from "../lib/db";
import { toast } from "sonner";

interface TimeEntriesContextType {
  entries: TimeSession[];
  loading: boolean;
  refreshEntries: () => Promise<void>;
  getTotalTimeToday: () => number;
  getProjectTimeToday: (projectId: number) => number;
}

const TimeEntriesContext = createContext<TimeEntriesContextType | undefined>(undefined);

export function TimeEntriesProvider({ children }: { children: ReactNode }) {
  const [entries, setEntries] = useState<TimeSession[]>([]);
  const [loading, setLoading] = useState(true);

  const loadEntries = async () => {
    try {
      setLoading(true);
      const sessions = await getRecentSessions(100);
      setEntries(sessions);
    } catch (error) {
      console.error("Failed to load time entries:", error);
      toast.error("Failed to load time entries");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadEntries();
  }, []);

  const refreshEntries = async () => {
    await loadEntries();
  };

  const getTotalTimeToday = () => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const todayTimestamp = Math.floor(today.getTime() / 1000);

    return entries
      .filter((entry) => entry.started_at >= todayTimestamp && entry.duration_seconds)
      .reduce((sum, entry) => sum + (entry.duration_seconds || 0), 0);
  };

  const getProjectTimeToday = (projectId: number) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const todayTimestamp = Math.floor(today.getTime() / 1000);

    return entries
      .filter(
        (entry) =>
          entry.project_id === projectId &&
          entry.started_at >= todayTimestamp &&
          entry.duration_seconds
      )
      .reduce((sum, entry) => sum + (entry.duration_seconds || 0), 0);
  };

  return (
    <TimeEntriesContext.Provider
      value={{
        entries,
        loading,
        refreshEntries,
        getTotalTimeToday,
        getProjectTimeToday,
      }}
    >
      {children}
    </TimeEntriesContext.Provider>
  );
}

export function useTimeEntries() {
  const context = useContext(TimeEntriesContext);
  if (!context) {
    throw new Error("useTimeEntries must be used within TimeEntriesProvider");
  }
  return context;
}


import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { startSession, endSession, updateTrayTime } from "../lib/db";
import { formatTime } from "../lib/utils";
import { toast } from "sonner";

type TimerStatus = "idle" | "running" | "paused";
type SessionType = "stopwatch" | "work" | "short_break" | "long_break";

interface TimerState {
  status: TimerStatus;
  sessionType: SessionType;
  sessionId: number | null;
  description: string;
  projectId: number | null;
  seconds: number;
  pomodoroCount: number; // completed work sessions
}

interface TimerContextType {
  state: TimerState;
  start: (description?: string, projectId?: number | null) => Promise<void>;
  pause: () => void;
  resume: () => void;
  stop: () => Promise<void>;
  updateDescription: (description: string) => void;
  updateProjectId: (projectId: number | null) => void;
  startPomodoro: (type: SessionType, description?: string, projectId?: number | null) => Promise<void>;
  skipSession: () => Promise<void>;
  reset: () => void;
}

const TimerContext = createContext<TimerContextType | undefined>(undefined);

export function TimerProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<TimerState>({
    status: "idle",
    sessionType: "stopwatch",
    sessionId: null,
    description: "",
    projectId: null,
    seconds: 0,
    pomodoroCount: 0,
  });

  // Timer effect
  useEffect(() => {
    let interval: number | undefined;

    if (state.status === "running") {
      interval = window.setInterval(() => {
        setState((prev) => {
          const newSeconds = prev.seconds + 1;
          updateTrayTime(formatTime(newSeconds));
          return { ...prev, seconds: newSeconds };
        });
      }, 1000);
    } else {
      updateTrayTime("");
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [state.status]);

  const start = async (description?: string, projectId?: number | null) => {
    try {
      const sessionId = await startSession(
        projectId || undefined,
        description || undefined,
        "stopwatch"
      );
      setState({
        status: "running",
        sessionType: "stopwatch",
        sessionId,
        description: description || "",
        projectId: projectId || null,
        seconds: 0,
        pomodoroCount: state.pomodoroCount,
      });
      toast.success("Timer started");
    } catch (error) {
      console.error("Failed to start timer:", error);
      toast.error("Failed to start timer");
    }
  };

  const pause = () => {
    setState((prev) => ({ ...prev, status: "paused" }));
    updateTrayTime("");
    toast.info("Timer paused");
  };

  const resume = () => {
    setState((prev) => ({ ...prev, status: "running" }));
    toast.success("Timer resumed");
  };

  const stop = async () => {
    if (state.sessionId !== null) {
      try {
        await endSession(state.sessionId, state.seconds);
        toast.success(`Session saved: ${formatTime(state.seconds)}`);
      } catch (error) {
        console.error("Failed to end session:", error);
        toast.error("Failed to save session");
      }
    }
    setState({
      status: "idle",
      sessionType: "stopwatch",
      sessionId: null,
      description: "",
      projectId: null,
      seconds: 0,
      pomodoroCount: state.pomodoroCount,
    });
    updateTrayTime("");
  };

  const updateDescription = (description: string) => {
    setState((prev) => ({ ...prev, description }));
  };

  const updateProjectId = (projectId: number | null) => {
    setState((prev) => ({ ...prev, projectId }));
  };

  const startPomodoro = async (
    type: SessionType,
    description?: string,
    projectId?: number | null
  ) => {
    try {
      const sessionId = await startSession(
        projectId || undefined,
        description || undefined,
        type
      );
      setState({
        status: "running",
        sessionType: type,
        sessionId,
        description: description || "",
        projectId: projectId || null,
        seconds: 0,
        pomodoroCount: state.pomodoroCount,
      });
      toast.success(`${type === "work" ? "Work" : "Break"} session started`);
    } catch (error) {
      console.error("Failed to start pomodoro:", error);
      toast.error("Failed to start session");
    }
  };

  const skipSession = async () => {
    if (state.sessionId !== null) {
      try {
        await endSession(state.sessionId, state.seconds);
      } catch (error) {
        console.error("Failed to end session:", error);
      }
    }
    
    const newPomodoroCount = state.sessionType === "work" 
      ? state.pomodoroCount + 1 
      : state.pomodoroCount;

    setState({
      status: "idle",
      sessionType: "stopwatch",
      sessionId: null,
      description: state.description,
      projectId: state.projectId,
      seconds: 0,
      pomodoroCount: newPomodoroCount,
    });
    updateTrayTime("");
    toast.info("Session skipped");
  };

  const reset = () => {
    setState({
      status: "idle",
      sessionType: "stopwatch",
      sessionId: null,
      description: "",
      projectId: null,
      seconds: 0,
      pomodoroCount: 0,
    });
    updateTrayTime("");
  };

  return (
    <TimerContext.Provider
      value={{
        state,
        start,
        pause,
        resume,
        stop,
        updateDescription,
        updateProjectId,
        startPomodoro,
        skipSession,
        reset,
      }}
    >
      {children}
    </TimerContext.Provider>
  );
}

export function useTimer() {
  const context = useContext(TimerContext);
  if (!context) {
    throw new Error("useTimer must be used within TimerProvider");
  }
  return context;
}


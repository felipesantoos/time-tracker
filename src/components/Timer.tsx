import { Play, Pause, RotateCcw, Settings } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { formatTime } from "../lib/utils";
import { startSession, endSession, updateTrayTime, playAlertSound, getSetting, saveSetting } from "../lib/db";
import { sendNotification } from "@tauri-apps/plugin-notification";
import type { Project } from "../lib/db";

interface TimerProps {
  projects: Project[];
  onRefresh: () => void;
}

type TimerMode = "work" | "shortBreak" | "longBreak";

export default function Timer({ projects, onRefresh }: TimerProps) {
  const [seconds, setSeconds] = useState(25 * 60);
  const [isRunning, setIsRunning] = useState(false);
  const [sessionId, setSessionId] = useState<number | null>(null);
  const [selectedProjectId, setSelectedProjectId] = useState<number | null>(null);
  const [mode, setMode] = useState<TimerMode>("work");
  const [pomodoroCount, setPomodoroCount] = useState(0);
  const [showSettings, setShowSettings] = useState(false);

  // Timer settings
  const [workMinutes, setWorkMinutes] = useState(25);
  const [shortBreakMinutes, setShortBreakMinutes] = useState(5);
  const [longBreakMinutes, setLongBreakMinutes] = useState(15);
  const [pomodorosUntilLongBreak, setPomodorosUntilLongBreak] = useState(4);

  // Load settings on mount
  useEffect(() => {
    const loadSettings = async () => {
      try {
        const work = await getSetting("timer_work_minutes");
        const shortBreak = await getSetting("timer_short_break_minutes");
        const longBreak = await getSetting("timer_long_break_minutes");
        const pomodorosCount = await getSetting("timer_pomodoros_until_long_break");

        if (work) setWorkMinutes(Number(work));
        if (shortBreak) setShortBreakMinutes(Number(shortBreak));
        if (longBreak) setLongBreakMinutes(Number(longBreak));
        if (pomodorosCount) setPomodorosUntilLongBreak(Number(pomodorosCount));
      } catch (error) {
        console.error("Failed to load timer settings:", error);
      }
    };
    loadSettings();
  }, []);

  // Update seconds when mode or settings change
  useEffect(() => {
    if (!isRunning) {
      switch (mode) {
        case "work":
          setSeconds(workMinutes * 60);
          break;
        case "shortBreak":
          setSeconds(shortBreakMinutes * 60);
          break;
        case "longBreak":
          setSeconds(longBreakMinutes * 60);
          break;
      }
    }
  }, [mode, workMinutes, shortBreakMinutes, longBreakMinutes, isRunning]);

  useEffect(() => {
    let interval: number | undefined;

    if (isRunning && seconds > 0) {
      interval = window.setInterval(() => {
        setSeconds((prev) => {
          const newValue = prev - 1;
          updateTrayTime(formatTime(newValue));
          return newValue;
        });
      }, 1000);
    } else if (isRunning && seconds === 0) {
      handleTimerComplete();
    } else {
      updateTrayTime("");
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isRunning, seconds]);

  const handleTimerComplete = async () => {
    setIsRunning(false);
    
    // Play sound
    await playAlertSound();

    // Send notification
    await sendNotification({
      title: "Timer Completed!",
      body: mode === "work" 
        ? "Work time finished. Time for a break!" 
        : "Break finished. Ready to work?",
    });

    // Save session if it was work time
    if (mode === "work" && sessionId !== null) {
      try {
        const duration = workMinutes * 60;
        await endSession(sessionId, duration);
        toast.success(`Session saved: ${formatTime(duration)}`);
        onRefresh();
        setSessionId(null);
        setPomodoroCount((prev) => prev + 1);
      } catch (error) {
        console.error("Failed to end session:", error);
        toast.error("Failed to save session");
      }
    }

    toast.success("Timer completed!");
    updateTrayTime("");
  };

  const handleStart = async () => {
    if (mode === "work" && sessionId === null) {
      try {
        const id = await startSession(
          selectedProjectId || undefined,
          undefined,
          "timer"
        );
        setSessionId(id);
      } catch (error) {
        console.error("Failed to start session:", error);
        toast.error("Failed to start session");
        return;
      }
    }
    setIsRunning(true);
    toast.success("Timer started");
  };

  const handlePause = () => {
    setIsRunning(false);
    toast.info("Timer paused");
  };

  const handleReset = () => {
    setIsRunning(false);
    switch (mode) {
      case "work":
        setSeconds(workMinutes * 60);
        break;
      case "shortBreak":
        setSeconds(shortBreakMinutes * 60);
        break;
      case "longBreak":
        setSeconds(longBreakMinutes * 60);
        break;
    }
    setSessionId(null);
    updateTrayTime("");
    toast.info("Timer reset");
  };

  const handleModeChange = (newMode: TimerMode) => {
    if (isRunning) {
      handlePause();
    }
    setMode(newMode);
    setSessionId(null);
  };

  const handleSaveSettings = async () => {
    try {
      await saveSetting("timer_work_minutes", workMinutes.toString());
      await saveSetting("timer_short_break_minutes", shortBreakMinutes.toString());
      await saveSetting("timer_long_break_minutes", longBreakMinutes.toString());
      await saveSetting("timer_pomodoros_until_long_break", pomodorosUntilLongBreak.toString());
      setShowSettings(false);
      toast.success("Settings saved");
    } catch (error) {
      console.error("Failed to save settings:", error);
      toast.error("Failed to save settings");
    }
  };

  return (
    <div className="space-y-6">
      {/* Mode selector */}
      <div className="flex gap-2 bg-gray-100 p-2 rounded-lg">
        <button
          onClick={() => handleModeChange("work")}
          className={`flex-1 py-2 px-4 rounded-md font-medium transition-colors ${
            mode === "work"
              ? "bg-blue-500 text-white"
              : "bg-white text-gray-700 hover:bg-gray-50"
          }`}
        >
          Work
        </button>
        <button
          onClick={() => handleModeChange("shortBreak")}
          className={`flex-1 py-2 px-4 rounded-md font-medium transition-colors ${
            mode === "shortBreak"
              ? "bg-green-500 text-white"
              : "bg-white text-gray-700 hover:bg-gray-50"
          }`}
        >
          Short Break
        </button>
        <button
          onClick={() => handleModeChange("longBreak")}
          className={`flex-1 py-2 px-4 rounded-md font-medium transition-colors ${
            mode === "longBreak"
              ? "bg-purple-500 text-white"
              : "bg-white text-gray-700 hover:bg-gray-50"
          }`}
        >
          Long Break
        </button>
      </div>

      <div className="text-center">
        <div className="text-7xl font-bold font-mono text-gray-800 mb-4">
          {formatTime(seconds)}
        </div>

        <div className="text-sm text-gray-600 mb-8">
          Pomodoros completed: {pomodoroCount} / {pomodorosUntilLongBreak}
        </div>

        <div className="flex items-center justify-center gap-3 mb-6">
          {!isRunning ? (
            <button
              onClick={handleStart}
              className="flex items-center gap-2 px-6 py-3 bg-green-500 hover:bg-green-600 text-white rounded-lg font-medium transition-colors"
            >
              <Play className="w-5 h-5" />
              Start
            </button>
          ) : (
            <button
              onClick={handlePause}
              className="flex items-center gap-2 px-6 py-3 bg-yellow-500 hover:bg-yellow-600 text-white rounded-lg font-medium transition-colors"
            >
              <Pause className="w-5 h-5" />
              Pause
            </button>
          )}

          <button
            onClick={handleReset}
            className="flex items-center gap-2 px-6 py-3 bg-gray-500 hover:bg-gray-600 text-white rounded-lg font-medium transition-colors"
          >
            <RotateCcw className="w-5 h-5" />
              Reset
          </button>

          <button
            onClick={() => setShowSettings(!showSettings)}
            className="flex items-center gap-2 px-6 py-3 bg-blue-500 hover:bg-blue-600 text-white rounded-lg font-medium transition-colors"
          >
            <Settings className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Settings panel */}
      {showSettings && (
        <div className="bg-gray-50 p-4 rounded-lg space-y-4">
          <h3 className="font-semibold text-gray-800">Timer Settings</h3>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Work (minutes)
            </label>
            <input
              type="number"
              value={workMinutes}
              onChange={(e) => setWorkMinutes(Number(e.target.value))}
              min="1"
              max="60"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Short Break (minutes)
            </label>
            <input
              type="number"
              value={shortBreakMinutes}
              onChange={(e) => setShortBreakMinutes(Number(e.target.value))}
              min="1"
              max="30"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Long Break (minutes)
            </label>
            <input
              type="number"
              value={longBreakMinutes}
              onChange={(e) => setLongBreakMinutes(Number(e.target.value))}
              min="1"
              max="60"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Pomodoros until long break
            </label>
            <input
              type="number"
              value={pomodorosUntilLongBreak}
              onChange={(e) => setPomodorosUntilLongBreak(Number(e.target.value))}
              min="1"
              max="10"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <button
            onClick={handleSaveSettings}
            className="w-full px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg font-medium transition-colors"
          >
            Save Settings
          </button>
        </div>
      )}

      {/* Project selection (only for work mode) */}
      {mode === "work" && (
        <div className="space-y-4 bg-gray-50 p-4 rounded-lg">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Project (optional)
            </label>
            <select
              value={selectedProjectId || ""}
              onChange={(e) => {
                setSelectedProjectId(e.target.value ? Number(e.target.value) : null);
              }}
              disabled={isRunning}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <option value="">No project</option>
              {projects.map((project) => (
                <option key={project.id} value={project.id}>
                  {project.name}
                </option>
              ))}
            </select>
          </div>
        </div>
      )}
    </div>
  );
}


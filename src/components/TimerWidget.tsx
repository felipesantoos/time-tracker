import { Play, Square } from "lucide-react";
import { useState, useEffect } from "react";
import { toast } from "sonner";
import { formatTime } from "../lib/utils";
import { startSession, endSession, updateTrayTime } from "../lib/db";
import type { Project } from "../lib/db";

interface TimerWidgetProps {
  projects: Project[];
  onSessionSaved: () => void;
  initialProjectId?: number | null;
  initialDescription?: string | null;
  autoStart?: boolean;
}

export default function TimerWidget({ 
  projects, 
  onSessionSaved,
  initialProjectId,
  initialDescription,
  autoStart 
}: TimerWidgetProps) {
  const [description, setDescription] = useState(initialDescription || "");
  const [seconds, setSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [sessionId, setSessionId] = useState<number | null>(null);
  const [selectedProjectId, setSelectedProjectId] = useState<number | null>(initialProjectId || null);
  const [shouldAutoStart, setShouldAutoStart] = useState(false);
  
  // Update when initial values change (from Continue button)
  useEffect(() => {
    if (initialProjectId !== undefined) {
      setSelectedProjectId(initialProjectId);
    }
    if (initialDescription !== undefined) {
      setDescription(initialDescription || "");
    }
    // Flag to auto-start
    if (autoStart && !isRunning) {
      setShouldAutoStart(true);
    }
  }, [initialProjectId, initialDescription, autoStart]);

  useEffect(() => {
    let interval: number | undefined;

    if (isRunning) {
      interval = window.setInterval(() => {
        setSeconds((prev) => {
          const newValue = prev + 1;
          updateTrayTime(formatTime(newValue));
          return newValue;
        });
      }, 1000);
    } else {
      updateTrayTime("");
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isRunning]);

  const handleStart = async () => {
    try {
      const id = await startSession(
        selectedProjectId || undefined,
        description || undefined,
        "stopwatch"
      );
      setSessionId(id);
      setIsRunning(true);
      setShouldAutoStart(false); // Reset flag
      toast.success("Timer started");
    } catch (error) {
      console.error("Failed to start session:", error);
      toast.error("Failed to start timer");
    }
  };
  
  // Auto-start effect
  useEffect(() => {
    if (shouldAutoStart && !isRunning) {
      handleStart();
    }
  }, [shouldAutoStart]);

  const handleStop = async () => {
    if (sessionId !== null) {
      try {
        await endSession(sessionId, seconds);
        toast.success(`Session saved: ${formatTime(seconds)}`);
        onSessionSaved();
      } catch (error) {
        console.error("Failed to end session:", error);
        toast.error("Failed to save session");
      }
    }
    setIsRunning(false);
    setSeconds(0);
    setSessionId(null);
    setDescription("");
    updateTrayTime("");
  };

  const selectedProject = projects.find((p) => p.id === selectedProjectId);

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      <div className="flex items-center gap-4">
        {/* Input de descrição */}
        <div className="flex-1">
          <input
            type="text"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="What are you working on?"
            disabled={isRunning}
            className="w-full text-lg input-clean font-medium text-toggl-dark placeholder-gray-400"
          />
          
          {/* Project selector */}
          <div className="flex items-center gap-4 mt-3">
            <select
              value={selectedProjectId || ""}
              onChange={(e) => {
                setSelectedProjectId(e.target.value ? Number(e.target.value) : null);
              }}
              disabled={isRunning}
              className="text-sm px-3 py-1.5 rounded-md border border-gray-200 focus:outline-none focus:border-toggl-purple disabled:opacity-50 disabled:cursor-not-allowed"
              style={{
                color: selectedProject?.color || '#6B7280',
                borderColor: selectedProject?.color || '#E5E7EB'
              }}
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

        {/* Timer display */}
        <div className="flex items-center gap-4">
          <div className="text-3xl font-mono font-bold text-toggl-dark tabular-nums">
            {formatTime(seconds)}
          </div>

          {/* Botão play/stop */}
          {!isRunning ? (
            <button
              onClick={handleStart}
              className="btn-play"
              title="Start timer"
            >
              <Play className="w-6 h-6 ml-0.5" />
            </button>
          ) : (
            <button
              onClick={handleStop}
              className="btn-play active"
              title="Stop and save"
            >
              <Square className="w-6 h-6" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}


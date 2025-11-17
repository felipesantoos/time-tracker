import { Play, Pause, RotateCcw } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { formatTime } from "../lib/utils";
import { startSession, endSession, updateTrayTime } from "../lib/db";
import type { Project, Task } from "../lib/db";

interface StopwatchProps {
  projects: Project[];
  tasks: Task[];
  onRefresh: () => void;
}

export default function Stopwatch({ projects, tasks, onRefresh }: StopwatchProps) {
  const [seconds, setSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [sessionId, setSessionId] = useState<number | null>(null);
  const [selectedProjectId, setSelectedProjectId] = useState<number | null>(null);
  const [selectedTaskId, setSelectedTaskId] = useState<number | null>(null);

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
        selectedTaskId || undefined,
        "stopwatch"
      );
      setSessionId(id);
      setIsRunning(true);
      toast.success("Cronômetro iniciado");
    } catch (error) {
      console.error("Failed to start session:", error);
      toast.error("Erro ao iniciar cronômetro");
    }
  };

  const handlePause = () => {
    setIsRunning(false);
    toast.info("Cronômetro pausado");
  };

  const handleStop = async () => {
    if (sessionId !== null) {
      try {
        await endSession(sessionId, seconds);
        toast.success(`Sessão salva: ${formatTime(seconds)}`);
        onRefresh();
      } catch (error) {
        console.error("Failed to end session:", error);
        toast.error("Erro ao salvar sessão");
      }
    }
    setIsRunning(false);
    setSeconds(0);
    setSessionId(null);
    updateTrayTime("");
  };

  const handleReset = () => {
    if (isRunning) {
      handlePause();
    }
    setSeconds(0);
    setSessionId(null);
    updateTrayTime("");
    toast.info("Cronômetro resetado");
  };

  const filteredTasks = selectedProjectId
    ? tasks.filter((t) => t.project_id === selectedProjectId)
    : tasks;

  return (
    <div className="space-y-6">
      <div className="text-center">
        <div className="text-7xl font-bold font-mono text-gray-800 mb-8">
          {formatTime(seconds)}
        </div>

        <div className="flex items-center justify-center gap-3 mb-6">
          {!isRunning ? (
            <button
              onClick={handleStart}
              className="flex items-center gap-2 px-6 py-3 bg-green-500 hover:bg-green-600 text-white rounded-lg font-medium transition-colors"
            >
              <Play className="w-5 h-5" />
              Iniciar
            </button>
          ) : (
            <button
              onClick={handlePause}
              className="flex items-center gap-2 px-6 py-3 bg-yellow-500 hover:bg-yellow-600 text-white rounded-lg font-medium transition-colors"
            >
              <Pause className="w-5 h-5" />
              Pausar
            </button>
          )}

          <button
            onClick={handleReset}
            className="flex items-center gap-2 px-6 py-3 bg-gray-500 hover:bg-gray-600 text-white rounded-lg font-medium transition-colors"
          >
            <RotateCcw className="w-5 h-5" />
            Resetar
          </button>
        </div>

        {seconds > 0 && (
          <button
            onClick={handleStop}
            className="px-6 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg font-medium transition-colors"
          >
            Parar e Salvar
          </button>
        )}
      </div>

      <div className="space-y-4 bg-gray-50 p-4 rounded-lg">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Projeto (opcional)
          </label>
          <select
            value={selectedProjectId || ""}
            onChange={(e) => {
              setSelectedProjectId(e.target.value ? Number(e.target.value) : null);
              setSelectedTaskId(null);
            }}
            disabled={isRunning}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <option value="">Sem projeto</option>
            {projects.map((project) => (
              <option key={project.id} value={project.id}>
                {project.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Tarefa (opcional)
          </label>
          <select
            value={selectedTaskId || ""}
            onChange={(e) =>
              setSelectedTaskId(e.target.value ? Number(e.target.value) : null)
            }
            disabled={isRunning || !selectedProjectId}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <option value="">Sem tarefa</option>
            {filteredTasks.map((task) => (
              <option key={task.id} value={task.id}>
                {task.name}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
}


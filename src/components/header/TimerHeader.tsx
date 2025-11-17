"use client"

import { useState } from "react";
import { Play, Pause, Square } from "lucide-react";
import { useTimer } from "../../contexts/TimerContext";
import { useProjects } from "../../contexts/ProjectsContext";
import { formatTime } from "../../lib/utils";
import { Input } from "@/components/ui/input";
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function TimerHeader() {
  const { state, updateDescription, updateProjectId, start, pause, resume, stop } = useTimer();
  const { projects } = useProjects();
  const [startTime, setStartTime] = useState("");
  const [endTime, setEndTime] = useState("");

  const selectedProject = projects.find((p) => p.id === state.projectId);

  const handleStart = () => {
    start(state.description, state.projectId);
  };

  const handlePause = () => {
    pause();
  };

  const handleResume = () => {
    resume();
  };

  const handleStop = () => {
    stop();
  };

  // Format current time for start/end time inputs
  const getCurrentTime = () => {
    const now = new Date();
    const hours = now.getHours().toString().padStart(2, '0');
    const minutes = now.getMinutes().toString().padStart(2, '0');
    return `${hours}:${minutes}`;
  };

  return (
    <div className="flex items-center gap-4 px-6 py-3 border-t border-black/10 border-b border-black/10 bg-white h-16">
      {/* Description Input */}
      <div className="flex-1 min-w-0">
        <Input
          type="text"
          value={state.description}
          onChange={(e) => updateDescription(e.target.value)}
          placeholder="What are you working on?"
          disabled={state.status === "running"}
          className="h-9 border-0 rounded-none focus-visible:ring-0 px-0 bg-transparent text-black placeholder:text-black/40 disabled:opacity-30 text-sm"
        />
      </div>

      {/* Project Selection */}
      <div className="shrink-0">
        <Select
          value={state.projectId?.toString() || undefined}
          onValueChange={(value) => {
            if (value === "__clear__") {
              updateProjectId(null);
            } else {
              updateProjectId(value ? Number(value) : null);
            }
          }}
          disabled={state.status === "running"}
        >
          <SelectTrigger 
            className="h-9 border-black/10 text-sm w-[140px]"
          >
            <SelectValue placeholder="No project" />
          </SelectTrigger>
          <SelectContent>
            {state.projectId && (
              <SelectItem value="__clear__">
                <span className="text-black/60">Clear selection</span>
              </SelectItem>
            )}
            {projects.map((project) => (
              <SelectItem key={project.id} value={project.id.toString()}>
                <div className="flex items-center gap-2">
                  <div 
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: project.color }}
                  />
                  {project.name}
                </div>
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Start Time */}
      <div className="shrink-0">
        <Input
          type="time"
          value={startTime || getCurrentTime()}
          onChange={(e) => setStartTime(e.target.value)}
          disabled={state.status === "running"}
          className="h-9 w-[100px] border-black/10 text-sm disabled:opacity-30"
        />
      </div>

      {/* End Time */}
      <div className="shrink-0">
        <Input
          type="time"
          value={endTime}
          onChange={(e) => setEndTime(e.target.value)}
          disabled={state.status === "running"}
          className="h-9 w-[100px] border-black/10 text-sm disabled:opacity-30"
        />
      </div>

      {/* Action Buttons */}
      <div className="flex items-center gap-2 shrink-0">
        {state.status === "idle" && (
          <Button
            onClick={handleStart}
            size="sm"
            className="h-9 px-4 bg-black hover:bg-black/90 text-white"
            title="Start (Space)"
          >
            <Play className="w-4 h-4 mr-1" fill="currentColor" />
            Start
          </Button>
        )}

        {state.status === "running" && (
          <>
            <Button
              onClick={handlePause}
              size="sm"
              className="h-9 px-4 bg-black hover:bg-black/90 text-white"
              title="Pause (Space)"
            >
              <Pause className="w-4 h-4 mr-1" fill="currentColor" />
              Pause
            </Button>
            <Button
              onClick={handleStop}
              size="sm"
              variant="outline"
              className="h-9 px-3 border-black/20"
              title="Stop"
            >
              <Square className="w-4 h-4" />
            </Button>
          </>
        )}

        {state.status === "paused" && (
          <>
            <Button
              onClick={handleResume}
              size="sm"
              className="h-9 px-4 bg-black hover:bg-black/90 text-white"
              title="Resume (Space)"
            >
              <Play className="w-4 h-4 mr-1" fill="currentColor" />
              Resume
            </Button>
            <Button
              onClick={handleStop}
              size="sm"
              variant="outline"
              className="h-9 px-3 border-black/20"
              title="Stop"
            >
              <Square className="w-4 h-4" />
            </Button>
          </>
        )}
      </div>
    </div>
  );
}


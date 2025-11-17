import { Play, Square, Pause, SkipForward } from "lucide-react";
import { useTimer } from "../../contexts/TimerContext";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function TimerControls() {
  const { state, start, pause, resume, stop, skipSession } = useTimer();

  const handleStart = () => {
    start(state.description, state.projectId);
  };

  const handleStop = () => {
    stop();
  };

  const handlePause = () => {
    pause();
  };

  const handleResume = () => {
    resume();
  };

  return (
    <div className="flex items-center justify-center gap-6">
      {state.status === "idle" && (
        <Button
          onClick={handleStart}
          size="icon"
          className={cn(
            "w-16 h-16 rounded-full bg-black hover:bg-black/90 text-white",
            "transition-all hover:scale-105"
          )}
          title="Start (Space)"
        >
          <Play className="w-8 h-8 ml-0.5" fill="currentColor" />
        </Button>
      )}

      {state.status === "running" && (
        <>
          <Button
            onClick={handlePause}
            size="icon"
            className={cn(
              "w-16 h-16 rounded-full bg-black hover:bg-black/90 text-white",
              "transition-all hover:scale-105"
            )}
            title="Pause (Space)"
          >
            <Pause className="w-8 h-8" fill="currentColor" />
          </Button>

          <Button
            onClick={handleStop}
            size="icon"
            variant="outline"
            className="w-12 h-12 rounded-full border-black/20"
            title="Stop (Cmd+.)"
          >
            <Square className="w-5 h-5" />
          </Button>

          {state.sessionType !== "stopwatch" && (
            <Button
              onClick={skipSession}
              variant="ghost"
              className="gap-2 text-black/60 hover:text-black"
            >
              <SkipForward className="w-4 h-4" />
              Skip
            </Button>
          )}
        </>
      )}

      {state.status === "paused" && (
        <>
          <Button
            onClick={handleResume}
            size="icon"
            className={cn(
              "w-16 h-16 rounded-full bg-black hover:bg-black/90 text-white",
              "transition-all hover:scale-105"
            )}
            title="Resume (Space)"
          >
            <Play className="w-8 h-8 ml-0.5" fill="currentColor" />
          </Button>

          <Button
            onClick={handleStop}
            size="icon"
            variant="outline"
            className="w-12 h-12 rounded-full border-black/20"
            title="Stop (Cmd+.)"
          >
            <Square className="w-5 h-5" />
          </Button>
        </>
      )}
    </div>
  );
}

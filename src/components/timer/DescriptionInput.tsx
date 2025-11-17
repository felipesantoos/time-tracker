import { useTimer } from "../../contexts/TimerContext";
import { useProjects } from "../../contexts/ProjectsContext";
import { useTimeEntries } from "../../contexts/TimeEntriesContext";
import { formatTime } from "../../lib/utils";
import { Input } from "@/components/ui/input";
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Clock } from "lucide-react";

export default function DescriptionInput() {
  const { state, updateDescription, updateProjectId } = useTimer();
  const { projects } = useProjects();
  const { getProjectTimeToday, getTotalTimeToday } = useTimeEntries();

  const selectedProject = projects.find((p) => p.id === state.projectId);
  const todayTotal = getTotalTimeToday() + (state.status === "running" ? state.seconds : 0);
  const projectToday = state.projectId 
    ? getProjectTimeToday(state.projectId) + (state.status === "running" ? state.seconds : 0)
    : 0;

  return (
    <div className="space-y-4">
      <Input
        type="text"
        value={state.description}
        onChange={(e) => updateDescription(e.target.value)}
        placeholder="What are you working on?"
        disabled={state.status === "running"}
        className="text-xl h-auto py-3 font-medium border-0 border-b border-black/10 rounded-none focus-visible:ring-0 focus-visible:border-black focus-visible:border-b-2 px-0 bg-transparent text-black placeholder:text-black/40 disabled:opacity-30"
        autoFocus
      />

      {selectedProject && projectToday > 0 && (
        <div className="flex items-center gap-2">
          <Badge variant="secondary" className="gap-1.5 border-black/20">
            <Clock className="w-3 h-3" />
            Today: {formatTime(projectToday)}
          </Badge>
        </div>
      )}
    </div>
  );
}

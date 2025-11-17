import { useTimeEntries } from "../../contexts/TimeEntriesContext";
import { useProjects } from "../../contexts/ProjectsContext";
import { useTimer } from "../../contexts/TimerContext";
import TimeEntry from "../TimeEntry";
import TimeEntryGroup from "../TimeEntryGroup";
import type { TimeSession } from "../../lib/db";
import { formatTime } from "../../lib/utils";
import { Separator } from "@/components/ui/separator";

interface EntriesListProps {
  searchTerm: string;
  filter: "all" | "today" | "week";
}

export default function EntriesList({ searchTerm, filter }: EntriesListProps) {
  const { entries, refreshEntries } = useTimeEntries();
  const { projects } = useProjects();
  const { start, updateDescription, updateProjectId } = useTimer();

  // Filter entries
  const filterByDate = (sessions: TimeSession[]) => {
    if (filter === "all") return sessions;

    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const todayTimestamp = Math.floor(today.getTime() / 1000);

    if (filter === "today") {
      return sessions.filter((s) => s.started_at >= todayTimestamp);
    }

    if (filter === "week") {
      const weekAgo = new Date(today);
      weekAgo.setDate(weekAgo.getDate() - 7);
      const weekTimestamp = Math.floor(weekAgo.getTime() / 1000);
      return sessions.filter((s) => s.started_at >= weekTimestamp);
    }

    return sessions;
  };

  const filterBySearch = (sessions: TimeSession[]) => {
    if (!searchTerm) return sessions;

    const lowerSearch = searchTerm.toLowerCase();
    return sessions.filter((session) => {
      const description = session.description?.toLowerCase() || "";
      const project = projects.find((p) => p.id === session.project_id);
      const projectName = project?.name.toLowerCase() || "";
      return description.includes(lowerSearch) || projectName.includes(lowerSearch);
    });
  };

  const filteredEntries = filterBySearch(filterByDate(entries));

  // Group by day
  const groupByDay = (sessions: TimeSession[]) => {
    const groups: Record<string, TimeSession[]> = {};
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const todayTimestamp = Math.floor(today.getTime() / 1000);

    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);
    const yesterdayTimestamp = Math.floor(yesterday.getTime() / 1000);

    sessions.forEach((session) => {
      let key: string;

      if (session.started_at >= todayTimestamp) {
        key = "Today";
      } else if (session.started_at >= yesterdayTimestamp) {
        key = "Yesterday";
      } else {
        const date = new Date(session.started_at * 1000);
        key = date.toLocaleDateString("en-US", {
          weekday: "long",
          day: "numeric",
          month: "long",
        });
      }

      if (!groups[key]) groups[key] = [];
      groups[key].push(session);
    });

    return groups;
  };

  // Group by project and description within a day
  const groupByProjectAndDescription = (sessions: TimeSession[]) => {
    const groups: Record<string, TimeSession[]> = {};
    sessions.forEach((session) => {
      const key = `${session.project_id || "null"}_${session.description || "null"}`;
      if (!groups[key]) groups[key] = [];
      groups[key].push(session);
    });
    return groups;
  };

  const calculateDayTotal = (sessions: TimeSession[]) => {
    return sessions.reduce((total, session) => {
      return total + (session.duration_seconds || 0);
    }, 0);
  };

  const getProject = (projectId?: number) => {
    return projects.find((p) => p.id === projectId);
  };

  const handleContinue = (projectId?: number | null, description?: string | null) => {
    updateProjectId(projectId || null);
    updateDescription(description || "");
    start(description || "", projectId || null);
  };

  const groupedSessions = groupByDay(filteredEntries);
  const dayKeys = Object.keys(groupedSessions);

  if (filteredEntries.length === 0) {
    return (
      <div className="text-center py-16 text-black/60">
        <p className="text-base font-medium">No time entries yet</p>
        <p className="text-sm mt-2">Start the timer to begin tracking your time</p>
      </div>
    );
  }

  return (
    <div className="space-y-8 pb-6">
      {dayKeys.map((day) => {
        const daySessions = groupedSessions[day];
        const dayTotal = calculateDayTotal(daySessions);

        const projectDescGroups = groupByProjectAndDescription(daySessions);
        const groupKeys = Object.keys(projectDescGroups);

        return (
          <div key={day}>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xs font-semibold text-black/60 uppercase tracking-wider">
                {day}
              </h3>
              <div className="text-sm font-semibold text-black tabular-nums">
                {formatTime(dayTotal)}
              </div>
            </div>

            <Separator className="mb-4 bg-black/10" />

            <div className="space-y-2">
              {groupKeys.map((groupKey) => {
                const groupSessions = projectDescGroups[groupKey];
                const firstSession = groupSessions[0];
                const project = getProject(firstSession.project_id);

                if (groupSessions.length === 1) {
                  return (
                    <TimeEntry
                      key={firstSession.id}
                      session={firstSession}
                      project={project}
                      onDelete={refreshEntries}
                      onContinue={handleContinue}
                    />
                  );
                }

                return (
                  <TimeEntryGroup
                    key={groupKey}
                    sessions={groupSessions}
                    project={project}
                    onDelete={refreshEntries}
                    onContinue={handleContinue}
                  />
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
}

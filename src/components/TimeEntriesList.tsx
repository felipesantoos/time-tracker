import { formatTimeShort } from "../lib/utils";
import TimeEntry from "./TimeEntry";
import TimeEntryGroup from "./TimeEntryGroup";
import type { TimeSession, Project } from "../lib/db";

interface TimeEntriesListProps {
  sessions: TimeSession[];
  projects: Project[];
  onRefresh: () => void;
  onContinue: (projectId?: number | null, description?: string | null) => void;
}

export default function TimeEntriesList({
  sessions,
  projects,
  onRefresh,
  onContinue,
}: TimeEntriesListProps) {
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

  const groupByProjectAndDescription = (sessions: TimeSession[]) => {
    const groups: Record<string, TimeSession[]> = {};
    sessions.forEach((session) => {
      const key = `${session.project_id || 'null'}_${session.description || 'null'}`;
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

  const groupedSessions = groupByDay(sessions);
  const dayKeys = Object.keys(groupedSessions);

  if (sessions.length === 0) {
    return (
      <div className="text-center py-16 text-gray-400">
        <p className="text-lg">No time entries yet</p>
        <p className="text-sm mt-2">Start the timer to begin tracking your time</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {dayKeys.map((day) => {
        const daySessions = groupedSessions[day];
        const dayTotal = calculateDayTotal(daySessions);
        
        // Group sessions by project and description
        const projectDescGroups = groupByProjectAndDescription(daySessions);
        const groupKeys = Object.keys(projectDescGroups);

        return (
          <div key={day}>
            <div className="flex items-center justify-between mb-3 pb-2 border-b border-gray-200">
              <h3 className="text-sm font-semibold text-toggl-dark uppercase tracking-wide">
                {day}
              </h3>
              <div className="text-sm font-semibold text-toggl-dark">
                Total: {formatTimeShort(dayTotal)}
              </div>
            </div>

            <div className="space-y-2">
              {groupKeys.map((groupKey) => {
                const groupSessions = projectDescGroups[groupKey];
                const firstSession = groupSessions[0];
                const project = getProject(firstSession.project_id);

                // If only 1 session, render TimeEntry directly
                if (groupSessions.length === 1) {
                  return (
                    <TimeEntry
                      key={firstSession.id}
                      session={firstSession}
                      project={project}
                      onDelete={onRefresh}
                      onContinue={onContinue}
                    />
                  );
                }

                // If 2+ sessions, render TimeEntryGroup
                return (
                  <TimeEntryGroup
                    key={groupKey}
                    sessions={groupSessions}
                    project={project}
                    onDelete={onRefresh}
                    onContinue={onContinue}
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


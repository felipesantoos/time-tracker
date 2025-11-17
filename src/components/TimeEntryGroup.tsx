import { ChevronDown, ChevronRight, MoreVertical, Play, Trash2, Edit, Check, X } from "lucide-react";
import { useState } from "react";
import { formatTime } from "../lib/utils";
import type { TimeSession, Project } from "../lib/db";
import { toast } from "sonner";
import Database from "@tauri-apps/plugin-sql";
import TimeEntry from "./TimeEntry";
import { updateSession } from "../lib/db";

interface TimeEntryGroupProps {
  sessions: TimeSession[];
  project?: Project;
  onDelete: () => void;
  onContinue: (projectId?: number | null, description?: string | null) => void;
}

export default function TimeEntryGroup({ 
  sessions, 
  project, 
  onDelete, 
  onContinue 
}: TimeEntryGroupProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [showMenu, setShowMenu] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [isEditingDescription, setIsEditingDescription] = useState(false);
  const [editDescription, setEditDescription] = useState(sessions[0]?.description || "");

  // Calculate total duration
  const totalDuration = sessions.reduce((sum, session) => {
    return sum + (session.duration_seconds || 0);
  }, 0);

  // Get time range (first to last)
  const startTimes = sessions.map(s => s.started_at).sort((a, b) => a - b);
  const endTimes = sessions.map(s => s.ended_at).filter(e => e).sort((a, b) => a! - b!);
  
  const firstStart = startTimes[0];
  const lastEnd = endTimes[endTimes.length - 1];

  const formatTimeRange = () => {
    const startDate = new Date(firstStart * 1000);
    const startTime = startDate.toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
    });

    if (!lastEnd) return `${startTime} - In progress`;

    const endDate = new Date(lastEnd * 1000);
    const endTime = endDate.toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
    });

    return `${startTime} - ${endTime}`;
  };

  const handleDeleteClick = () => {
    if (!confirmDelete) {
      setConfirmDelete(true);
      setTimeout(() => setConfirmDelete(false), 3000);
    } else {
      handleDeleteAll();
    }
  };

  const handleDeleteAll = async () => {
    setShowMenu(false);
    setConfirmDelete(false);

    try {
      const db = await Database.load("sqlite:timetracker.db");
      
      // Delete all sessions in the group
      for (const session of sessions) {
        if (session.id) {
          await db.execute("DELETE FROM time_sessions WHERE id = $1", [session.id]);
        }
      }
      
      toast.success(`${sessions.length} entries deleted`);
      onDelete();
    } catch (error) {
      console.error("Failed to delete sessions:", error);
      toast.error("Failed to delete entries");
    }
  };

  const handleContinue = () => {
    // Use the first session's data as representative
    const firstSession = sessions[0];
    onContinue(firstSession.project_id, firstSession.description);
    setShowMenu(false);
  };

  const handleEditDescription = () => {
    setShowMenu(false);
    setEditDescription(sessions[0]?.description || "");
    setIsEditingDescription(true);
  };

  const handleCancelEdit = () => {
    setIsEditingDescription(false);
    setEditDescription(sessions[0]?.description || "");
  };

  const handleSaveDescription = async () => {
    try {
      // Update description for ALL sessions in the group
      for (const session of sessions) {
        if (session.id) {
          await updateSession(session.id, editDescription || undefined);
        }
      }

      toast.success(`Updated description for ${sessions.length} entries`);
      setIsEditingDescription(false);
      onDelete(); // Refresh list
    } catch (error) {
      console.error("Failed to update sessions:", error);
      toast.error("Failed to update description");
    }
  };

  const description = sessions[0]?.description;

  return (
    <div className="space-y-0">
      {/* Grouped Entry */}
      <div className="time-entry-card relative">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-2 flex-1">
            {/* Expand/Collapse Button */}
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className="p-1 hover:bg-gray-100 rounded transition-colors"
            >
              {isExpanded ? (
                <ChevronDown className="w-4 h-4 text-gray-600" />
              ) : (
                <ChevronRight className="w-4 h-4 text-gray-600" />
              )}
            </button>

            <div className="flex-1">
              {isEditingDescription ? (
                <div className="flex items-center gap-2 mb-2">
                  <input
                    type="text"
                    value={editDescription}
                    onChange={(e) => setEditDescription(e.target.value)}
                    placeholder="Description"
                    className="flex-1 px-3 py-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <button
                    onClick={handleSaveDescription}
                    className="p-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors"
                    title="Save"
                  >
                    <Check className="w-4 h-4" />
                  </button>
                  <button
                    onClick={handleCancelEdit}
                    className="p-2 bg-gray-400 text-white rounded-md hover:bg-gray-500 transition-colors"
                    title="Cancel"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                <>
                  {description && (
                    <div className="text-sm text-gray-900 font-medium mb-1">
                      {description}
                    </div>
                  )}
                </>
              )}

              <div className="flex items-center gap-2 mb-1">
                {project && (
                  <div className="flex items-center gap-2">
                    <div
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: project.color || "#9CA3AF" }}
                    />
                    <span className="text-sm text-toggl-dark">{project.name}</span>
                  </div>
                )}
                {!project && !description && !isEditingDescription && (
                  <span className="text-gray-400 text-sm">No description</span>
                )}
                {!isEditingDescription && (
                  <span className="text-xs text-gray-500">
                    • {sessions.length} {sessions.length === 1 ? "entry" : "entries"}
                  </span>
                )}
              </div>

              {!isEditingDescription && (
                <div className="text-xs text-gray-500">
                  {formatTimeRange()}
                </div>
              )}
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="text-lg font-semibold text-toggl-dark tabular-nums">
              {formatTime(totalDuration)}
            </div>

            <div className="relative">
              <button
                onClick={() => setShowMenu(!showMenu)}
                className="p-1 hover:bg-gray-100 rounded transition-colors"
              >
                <MoreVertical className="w-4 h-4 text-gray-400" />
              </button>

              {showMenu && (
                <>
                  <div
                    className="fixed inset-0 z-10"
                    onClick={() => setShowMenu(false)}
                  />
                  <div className="absolute right-0 top-8 bg-white rounded-lg shadow-lg border border-gray-200 py-1 z-20 min-w-[150px]">
                    <button
                      onClick={handleEditDescription}
                      className="w-full px-4 py-2 text-left text-sm hover:bg-gray-50 flex items-center gap-2"
                    >
                      <Edit className="w-4 h-4" />
                      Edit description
                    </button>
                    <button
                      onClick={handleContinue}
                      className="w-full px-4 py-2 text-left text-sm hover:bg-gray-50 flex items-center gap-2"
                    >
                      <Play className="w-4 h-4" />
                      Continue
                    </button>
                    <button
                      onClick={handleDeleteClick}
                      className={`w-full px-4 py-2 text-left text-sm flex items-center gap-2 ${
                        confirmDelete
                          ? "bg-red-600 text-white hover:bg-red-700"
                          : "text-red-600 hover:bg-red-50"
                      }`}
                    >
                      <Trash2 className="w-4 h-4" />
                      {confirmDelete ? "Click to confirm" : `Delete all (${sessions.length})`}
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Expanded Individual Entries */}
      {isExpanded && (
        <div className="ml-6 space-y-2 mt-2">
          {sessions.map((session) => (
            <TimeEntry
              key={session.id}
              session={session}
              project={project}
              onDelete={onDelete}
              onContinue={onContinue}
            />
          ))}
        </div>
      )}
    </div>
  );
}


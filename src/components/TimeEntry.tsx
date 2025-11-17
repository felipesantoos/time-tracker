import { MoreVertical, Play, Trash2, Edit, Check, X } from "lucide-react";
import { useState } from "react";
import { formatTime } from "../lib/utils";
import type { TimeSession, Project } from "../lib/db";
import { toast } from "sonner";
import Database from "@tauri-apps/plugin-sql";
import { updateSession } from "../lib/db";

interface TimeEntryProps {
  session: TimeSession;
  project?: Project;
  onDelete: () => void;
  onContinue: (projectId?: number | null, description?: string | null) => void;
}

export default function TimeEntry({ session, project, onDelete, onContinue }: TimeEntryProps) {
  const [showMenu, setShowMenu] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editDescription, setEditDescription] = useState(session.description || "");
  const [editStartTime, setEditStartTime] = useState("");
  const [editEndTime, setEditEndTime] = useState("");

  const formatTimeRange = (start: number, end?: number) => {
    const startDate = new Date(start * 1000);
    const startTime = startDate.toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
    });

    if (!end) return `${startTime} - In progress`;

    const endDate = new Date(end * 1000);
    const endTime = endDate.toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
    });

    return `${startTime} - ${endTime}`;
  };

  const handleDeleteClick = () => {
    if (!confirmDelete) {
      setConfirmDelete(true);
      setTimeout(() => setConfirmDelete(false), 3000); // Reset after 3 seconds
    } else {
      handleDelete();
    }
  };

  const handleDelete = async () => {
    if (!session.id) return;
    
    setShowMenu(false);
    setConfirmDelete(false);
    
    try {
      const db = await Database.load("sqlite:timetracker.db");
      await db.execute("DELETE FROM time_sessions WHERE id = $1", [session.id]);
      toast.success("Entry deleted");
      onDelete();
    } catch (error) {
      console.error("Failed to delete session:", error);
      toast.error("Failed to delete entry");
    }
  };

  const handleContinue = () => {
    onContinue(session.project_id, session.description);
    setShowMenu(false);
  };

  const timestampToTimeInput = (timestamp: number): string => {
    const date = new Date(timestamp * 1000);
    const hours = date.getHours().toString().padStart(2, '0');
    const minutes = date.getMinutes().toString().padStart(2, '0');
    return `${hours}:${minutes}`;
  };

  const parseTimeInput = (timeStr: string, baseTimestamp: number): number => {
    const [hours, minutes] = timeStr.split(':').map(Number);
    const date = new Date(baseTimestamp * 1000);
    date.setHours(hours, minutes, 0, 0);
    return Math.floor(date.getTime() / 1000);
  };

  const handleEdit = () => {
    setShowMenu(false);
    setEditDescription(session.description || "");
    setEditStartTime(timestampToTimeInput(session.started_at));
    setEditEndTime(session.ended_at ? timestampToTimeInput(session.ended_at) : "");
    setIsEditing(true);
  };

  const handleCancel = () => {
    setIsEditing(false);
    setEditDescription(session.description || "");
    setEditStartTime("");
    setEditEndTime("");
  };

  const handleSave = async () => {
    if (!session.id) return;

    try {
      // Parse times
      const newStartedAt = parseTimeInput(editStartTime, session.started_at);
      const newEndedAt = editEndTime ? parseTimeInput(editEndTime, session.ended_at || session.started_at) : undefined;

      // Validate: end time must be after start time
      if (newEndedAt && newEndedAt <= newStartedAt) {
        toast.error("End time must be after start time");
        return;
      }

      // Calculate new duration
      const newDuration = newEndedAt ? newEndedAt - newStartedAt : undefined;

      // Update database
      await updateSession(
        session.id,
        editDescription || undefined,
        newStartedAt,
        newEndedAt,
        newDuration
      );

      toast.success("Entry updated");
      setIsEditing(false);
      onDelete(); // Refresh list
    } catch (error) {
      console.error("Failed to update session:", error);
      toast.error("Failed to update entry");
    }
  };

  if (isEditing) {
    return (
      <div className="time-entry-card relative bg-blue-50">
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1 space-y-3">
            {/* Description Input */}
            <input
              type="text"
              value={editDescription}
              onChange={(e) => setEditDescription(e.target.value)}
              placeholder="Description"
              className="w-full px-3 py-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />

            {/* Project Display (read-only) */}
            <div className="flex items-center gap-2">
              {project && (
                <div className="flex items-center gap-2">
                  <div
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: project.color || "#9CA3AF" }}
                  />
                  <span className="text-sm text-toggl-dark">{project.name}</span>
                </div>
              )}
            </div>

            {/* Time Inputs */}
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <label className="text-xs text-gray-600">Start:</label>
                <input
                  type="time"
                  value={editStartTime}
                  onChange={(e) => setEditStartTime(e.target.value)}
                  className="px-2 py-1 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div className="flex items-center gap-2">
                <label className="text-xs text-gray-600">End:</label>
                <input
                  type="time"
                  value={editEndTime}
                  onChange={(e) => setEditEndTime(e.target.value)}
                  className="px-2 py-1 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
          </div>

          {/* Save/Cancel Buttons */}
          <div className="flex items-center gap-2">
            <button
              onClick={handleSave}
              className="p-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors"
              title="Save"
            >
              <Check className="w-4 h-4" />
            </button>
            <button
              onClick={handleCancel}
              className="p-2 bg-gray-400 text-white rounded-md hover:bg-gray-500 transition-colors"
              title="Cancel"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="time-entry-card relative">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          {session.description && (
            <div className="text-sm text-gray-900 font-medium mb-1">
              {session.description}
            </div>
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
            {!project && !session.description && (
              <span className="text-gray-400 text-sm">No description</span>
            )}
          </div>

          <div className="text-xs text-gray-500">
            {formatTimeRange(session.started_at, session.ended_at)}
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="text-lg font-semibold text-toggl-dark tabular-nums">
            {session.duration_seconds
              ? formatTime(session.duration_seconds)
              : "In progress"}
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
                    onClick={handleEdit}
                    className="w-full px-4 py-2 text-left text-sm hover:bg-gray-50 flex items-center gap-2"
                  >
                    <Edit className="w-4 h-4" />
                    Edit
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
                    {confirmDelete ? "Click again to confirm" : "Delete"}
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}


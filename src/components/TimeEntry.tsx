import { MoreVertical, Play, Trash2, Edit, Check, X } from "lucide-react";
import { useState } from "react";
import { formatTime } from "../lib/utils";
import type { TimeSession, Project } from "../lib/db";
import { toast } from "sonner";
import Database from "@tauri-apps/plugin-sql";
import { updateSession } from "../lib/db";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { 
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";

interface TimeEntryProps {
  session: TimeSession;
  project?: Project;
  onDelete: () => void;
  onContinue: (projectId?: number | null, description?: string | null) => void;
}

export default function TimeEntry({ session, project, onDelete, onContinue }: TimeEntryProps) {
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
      setTimeout(() => setConfirmDelete(false), 3000);
    } else {
      handleDelete();
    }
  };

  const handleDelete = async () => {
    if (!session.id) return;
    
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
      const newStartedAt = parseTimeInput(editStartTime, session.started_at);
      const newEndedAt = editEndTime ? parseTimeInput(editEndTime, session.ended_at || session.started_at) : undefined;

      if (newEndedAt && newEndedAt <= newStartedAt) {
        toast.error("End time must be after start time");
        return;
      }

      const newDuration = newEndedAt ? newEndedAt - newStartedAt : undefined;

      await updateSession(
        session.id,
        editDescription || undefined,
        newStartedAt,
        newEndedAt,
        newDuration
      );

      toast.success("Entry updated");
      setIsEditing(false);
      onDelete();
    } catch (error) {
      console.error("Failed to update session:", error);
      toast.error("Failed to update entry");
    }
  };

  if (isEditing) {
    return (
      <Card className="p-4 bg-black/5 border-black/10">
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1 space-y-3">
            <Input
              type="text"
              value={editDescription}
              onChange={(e) => setEditDescription(e.target.value)}
              placeholder="Description"
              className="border-black/10"
            />

              {project && (
              <div className="flex items-center gap-2 text-sm">
                  <div
                    className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: project.color }}
                  />
                <span className="text-black">{project.name}</span>
                </div>
              )}

            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <label className="text-xs text-black/60">Start:</label>
                <Input
                  type="time"
                  value={editStartTime}
                  onChange={(e) => setEditStartTime(e.target.value)}
                  className="w-32 border-black/10"
                />
              </div>
              <div className="flex items-center gap-2">
                <label className="text-xs text-black/60">End:</label>
                <Input
                  type="time"
                  value={editEndTime}
                  onChange={(e) => setEditEndTime(e.target.value)}
                  className="w-32 border-black/10"
                />
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Button
              onClick={handleSave}
              size="icon"
              className="bg-black hover:bg-black/90"
            >
              <Check className="w-4 h-4" />
            </Button>
            <Button
              onClick={handleCancel}
              size="icon"
              variant="outline"
              className="border-black/20"
            >
              <X className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </Card>
    );
  }

  return (
    <Card className={cn(
      "p-4 transition-all group border-black/10",
      "hover:bg-black/5"
    )}>
      <div className="flex items-start justify-between">
        <div className="flex-1 min-w-0">
          {session.description && (
            <div className="text-sm text-black font-medium mb-1 truncate">
              {session.description}
            </div>
          )}

            {project && (
            <Badge 
              variant="outline" 
              className="mb-2 gap-1.5 border-black/20"
            >
                <div
                className="w-2 h-2 rounded-full"
                style={{ backgroundColor: project.color }}
                />
              {project.name}
            </Badge>
            )}

            {!project && !session.description && (
            <span className="text-black/60 text-sm">No description</span>
            )}

          <div className="text-xs text-black/60">
            {formatTimeRange(session.started_at, session.ended_at)}
          </div>
        </div>

        <div className="flex items-center gap-3 ml-4">
          <div className="text-base font-semibold text-black tabular-nums">
            {session.duration_seconds
              ? formatTime(session.duration_seconds)
              : "In progress"}
          </div>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity text-black/60 hover:text-black hover:bg-black/5"
            >
                <MoreVertical className="w-4 h-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={handleEdit}>
                <Edit className="w-4 h-4 mr-2" />
                    Edit
              </DropdownMenuItem>
              <DropdownMenuItem onClick={handleContinue}>
                <Play className="w-4 h-4 mr-2" />
                    Continue
              </DropdownMenuItem>
              <DropdownMenuItem
                    onClick={handleDeleteClick}
                className={cn(
                  confirmDelete && "bg-black text-white"
                )}
                  >
                <Trash2 className="w-4 h-4 mr-2" />
                {confirmDelete ? "Click to confirm" : "Delete"}
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </Card>
  );
}

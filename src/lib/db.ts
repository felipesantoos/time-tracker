import { invoke } from "@tauri-apps/api/core";
import Database from "@tauri-apps/plugin-sql";

let db: Database | null = null;

async function getDb(): Promise<Database> {
  if (!db) {
    db = await Database.load("sqlite:timetracker.db");
  }
  return db;
}

export interface Project {
  id?: number;
  name: string;
  color?: string;
  daily_limit_minutes?: number;
  created_at?: number;
}

export interface TimeSession {
  id?: number;
  project_id?: number;
  description?: string;
  session_type: string;
  started_at: number;
  ended_at?: number;
  duration_seconds?: number;
}

// Project operations
export async function createProject(
  name: string,
  color?: string,
  dailyLimitMinutes?: number
): Promise<number> {
  const database = await getDb();
  const created_at = Math.floor(Date.now() / 1000);
  
  const result = await database.execute(
    "INSERT INTO projects (name, color, daily_limit_minutes, created_at) VALUES ($1, $2, $3, $4)",
    [name, color, dailyLimitMinutes, created_at]
  );
  
  return result.lastInsertId;
}

export async function getProjects(): Promise<Project[]> {
  const database = await getDb();
  return await database.select<Project[]>(
    "SELECT * FROM projects ORDER BY created_at DESC"
  );
}

export async function updateProject(
  id: number,
  name: string,
  color?: string,
  dailyLimitMinutes?: number
): Promise<void> {
  const database = await getDb();
  await database.execute(
    "UPDATE projects SET name = $1, color = $2, daily_limit_minutes = $3 WHERE id = $4",
    [name, color, dailyLimitMinutes, id]
  );
}

export async function deleteProject(id: number): Promise<void> {
  const database = await getDb();
  await database.execute("DELETE FROM projects WHERE id = $1", [id]);
}

// Session operations
export async function startSession(
  projectId?: number,
  description?: string,
  sessionType?: string
): Promise<number> {
  const database = await getDb();
  const started_at = Math.floor(Date.now() / 1000);
  
  const result = await database.execute(
    "INSERT INTO time_sessions (project_id, description, session_type, started_at) VALUES ($1, $2, $3, $4)",
    [projectId, description, sessionType || "stopwatch", started_at]
  );
  
  return result.lastInsertId;
}

export async function endSession(
  id: number,
  durationSeconds: number
): Promise<void> {
  const database = await getDb();
  const ended_at = Math.floor(Date.now() / 1000);
  
  await database.execute(
    "UPDATE time_sessions SET ended_at = $1, duration_seconds = $2 WHERE id = $3",
    [ended_at, durationSeconds, id]
  );
}

export async function updateSession(
  id: number,
  description?: string,
  startedAt?: number,
  endedAt?: number,
  durationSeconds?: number
): Promise<void> {
  const database = await getDb();
  
  // Build dynamic UPDATE query based on provided params
  const updates: string[] = [];
  const values: any[] = [];
  let paramIndex = 1;
  
  if (description !== undefined) {
    updates.push(`description = $${paramIndex++}`);
    values.push(description);
  }
  if (startedAt !== undefined) {
    updates.push(`started_at = $${paramIndex++}`);
    values.push(startedAt);
  }
  if (endedAt !== undefined) {
    updates.push(`ended_at = $${paramIndex++}`);
    values.push(endedAt);
  }
  if (durationSeconds !== undefined) {
    updates.push(`duration_seconds = $${paramIndex++}`);
    values.push(durationSeconds);
  }
  
  values.push(id);
  
  await database.execute(
    `UPDATE time_sessions SET ${updates.join(', ')} WHERE id = $${paramIndex}`,
    values
  );
}

export async function getTodayTime(projectId: number): Promise<number> {
  const database = await getDb();
  const todayStart = new Date();
  todayStart.setHours(0, 0, 0, 0);
  const todayStartTimestamp = Math.floor(todayStart.getTime() / 1000);
  
  const result = await database.select<Array<{ total: number | null }>>(
    "SELECT COALESCE(SUM(duration_seconds), 0) as total FROM time_sessions WHERE project_id = $1 AND started_at >= $2",
    [projectId, todayStartTimestamp]
  );
  
  return result[0]?.total || 0;
}

export async function getRecentSessions(limit: number): Promise<TimeSession[]> {
  const database = await getDb();
  return await database.select<TimeSession[]>(
    "SELECT * FROM time_sessions ORDER BY started_at DESC LIMIT $1",
    [limit]
  );
}

// Settings operations
export async function getSetting(key: string): Promise<string | null> {
  const database = await getDb();
  const result = await database.select<Array<{ value: string }>>(
    "SELECT value FROM settings WHERE key = $1",
    [key]
  );
  
  return result[0]?.value || null;
}

export async function saveSetting(key: string, value: string): Promise<void> {
  const database = await getDb();
  await database.execute(
    "INSERT OR REPLACE INTO settings (key, value) VALUES ($1, $2)",
    [key, value]
  );
}

// Tray operations
export async function updateTrayTime(time: string): Promise<void> {
  await invoke("update_tray_time", { time });
}

export async function playAlertSound(): Promise<void> {
  await invoke("play_alert_sound");
}

import { isPermissionGranted, requestPermission, sendNotification } from "@tauri-apps/plugin-notification";

export async function checkNotificationPermission(): Promise<boolean> {
  let permissionGranted = await isPermissionGranted();
  
  if (!permissionGranted) {
    const permission = await requestPermission();
    permissionGranted = permission === "granted";
  }
  
  return permissionGranted;
}

export async function sendTimerNotification(
  title: string,
  body: string,
  enabled: boolean = true,
  playSound: boolean = false
): Promise<void> {
  if (!enabled) return;

  const permissionGranted = await checkNotificationPermission();
  if (!permissionGranted) {
    console.warn("Notification permission not granted");
    return;
  }

  try {
    await sendNotification({
      title,
      body,
      sound: playSound ? "default" : undefined,
    });
  } catch (error) {
    console.error("Failed to send notification:", error);
  }
}

// Specific notification types
export async function notifyWorkSessionEnd(enabled: boolean, playSound: boolean) {
  await sendTimerNotification(
    "Work Session Complete",
    "Time to take a break! 🎉",
    enabled,
    playSound
  );
}

export async function notifyBreakEnd(description: string, enabled: boolean, playSound: boolean) {
  await sendTimerNotification(
    "Break Over",
    description ? `Back to work on "${description}"` : "Ready to start working again?",
    enabled,
    playSound
  );
}

export async function notifyDailyLimitReached(projectName: string, enabled: boolean, playSound: boolean) {
  await sendTimerNotification(
    "Daily Limit Reached",
    `You've reached your daily limit for ${projectName}`,
    enabled,
    playSound
  );
}

export async function notifyPomodoroComplete(count: number, enabled: boolean, playSound: boolean) {
  await sendTimerNotification(
    "Pomodoro Complete",
    `Great work! ${count} sessions completed today 🍅`,
    enabled,
    playSound
  );
}


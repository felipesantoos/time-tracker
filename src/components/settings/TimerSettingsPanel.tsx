import { useSettings } from "../../contexts/SettingsContext";
import { toast } from "sonner";

export default function TimerSettingsPanel() {
  const { settings, updatePomodoroSettings, updateNotificationSettings } = useSettings();

  const handlePomodoroChange = async (key: string, value: number | boolean) => {
    try {
      await updatePomodoroSettings({ [key]: value });
      toast.success("Setting updated");
    } catch (error) {
      toast.error("Failed to update setting");
    }
  };

  const handleNotificationChange = async (key: string, value: boolean | number) => {
    try {
      await updateNotificationSettings({ [key]: value });
      toast.success("Setting updated");
    } catch (error) {
      toast.error("Failed to update setting");
    }
  };

  return (
    <div className="space-y-6">
      {/* Pomodoro Section */}
      <div>
        <h4 className="text-lg font-semibold text-gray-900 mb-4">Pomodoro Settings</h4>
        
        <div className="space-y-4">
          {/* Work Duration */}
          <div>
            <label className="block font-medium text-gray-900 mb-2">
              Work duration (minutes)
            </label>
            <input
              type="number"
              min="1"
              max="120"
              value={settings.pomodoro.workDuration}
              onChange={(e) => handlePomodoroChange("workDuration", Number(e.target.value))}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-toggl-purple"
            />
          </div>

          {/* Short Break */}
          <div>
            <label className="block font-medium text-gray-900 mb-2">
              Short break (minutes)
            </label>
            <input
              type="number"
              min="1"
              max="60"
              value={settings.pomodoro.shortBreakDuration}
              onChange={(e) => handlePomodoroChange("shortBreakDuration", Number(e.target.value))}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-toggl-purple"
            />
          </div>

          {/* Long Break */}
          <div>
            <label className="block font-medium text-gray-900 mb-2">
              Long break (minutes)
            </label>
            <input
              type="number"
              min="1"
              max="120"
              value={settings.pomodoro.longBreakDuration}
              onChange={(e) => handlePomodoroChange("longBreakDuration", Number(e.target.value))}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-toggl-purple"
            />
          </div>

          {/* Long Break Interval */}
          <div>
            <label className="block font-medium text-gray-900 mb-2">
              Long break interval (every N sessions)
            </label>
            <input
              type="number"
              min="2"
              max="10"
              value={settings.pomodoro.longBreakInterval}
              onChange={(e) => handlePomodoroChange("longBreakInterval", Number(e.target.value))}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-toggl-purple"
            />
          </div>

          {/* Auto-start Options */}
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={settings.pomodoro.autoStartWork}
                onChange={(e) => handlePomodoroChange("autoStartWork", e.target.checked)}
                className="w-4 h-4 text-toggl-purple bg-gray-100 border-gray-300 rounded focus:ring-toggl-purple focus:ring-2"
              />
              <span className="text-gray-700">Auto-start next work session</span>
            </div>
            
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={settings.pomodoro.autoStartBreak}
                onChange={(e) => handlePomodoroChange("autoStartBreak", e.target.checked)}
                className="w-4 h-4 text-toggl-purple bg-gray-100 border-gray-300 rounded focus:ring-toggl-purple focus:ring-2"
              />
              <span className="text-gray-700">Auto-start break</span>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-gray-200" />

      {/* Notifications Section */}
      <div>
        <h4 className="text-lg font-semibold text-gray-900 mb-4">Notifications</h4>
        
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={settings.notifications.enabled}
              onChange={(e) => handleNotificationChange("enabled", e.target.checked)}
              className="w-4 h-4 text-toggl-purple bg-gray-100 border-gray-300 rounded focus:ring-toggl-purple focus:ring-2"
            />
            <span className="text-gray-700">Enable notifications</span>
          </div>

          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={settings.notifications.showOnlyWhenInBackground}
              onChange={(e) => handleNotificationChange("showOnlyWhenInBackground", e.target.checked)}
              disabled={!settings.notifications.enabled}
              className="w-4 h-4 text-toggl-purple bg-gray-100 border-gray-300 rounded focus:ring-toggl-purple focus:ring-2 disabled:opacity-50"
            />
            <span className="text-gray-700">Show only when app is in background</span>
          </div>

          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={settings.notifications.playSound}
              onChange={(e) => handleNotificationChange("playSound", e.target.checked)}
              disabled={!settings.notifications.enabled}
              className="w-4 h-4 text-toggl-purple bg-gray-100 border-gray-300 rounded focus:ring-toggl-purple focus:ring-2 disabled:opacity-50"
            />
            <span className="text-gray-700">Play sound with notifications</span>
          </div>

          {/* Volume Slider */}
          {settings.notifications.playSound && (
            <div>
              <label className="block font-medium text-gray-900 mb-2">
                Volume: {settings.notifications.volume}%
              </label>
              <input
                type="range"
                min="0"
                max="100"
                value={settings.notifications.volume}
                onChange={(e) => handleNotificationChange("volume", Number(e.target.value))}
                disabled={!settings.notifications.enabled}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer disabled:opacity-50"
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}


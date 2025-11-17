import { useSettings } from "../../contexts/SettingsContext";
import { toast } from "sonner";

export default function AppearanceSettingsPanel() {
  const { settings, updateSettings } = useSettings();

  const handleChange = async (key: keyof typeof settings, value: string | boolean) => {
    try {
      await updateSettings({ [key]: value });
      toast.success("Setting updated");
    } catch (error) {
      toast.error("Failed to update setting");
    }
  };

  return (
    <div className="space-y-6">
      {/* Theme */}
      <div>
        <label className="block font-medium text-gray-900 mb-2">
          Theme
        </label>
        <div className="grid grid-cols-3 gap-3">
          <button
            onClick={() => handleChange("theme", "light")}
            className={`px-4 py-3 rounded-lg border-2 transition-all ${
              settings.theme === "light"
                ? "border-toggl-purple bg-purple-50"
                : "border-gray-200 hover:border-gray-300"
            }`}
          >
            <div className="text-center">
              <div className="text-2xl mb-1">☀️</div>
              <div className="text-sm font-medium">Light</div>
            </div>
          </button>

          <button
            onClick={() => handleChange("theme", "dark")}
            className={`px-4 py-3 rounded-lg border-2 transition-all ${
              settings.theme === "dark"
                ? "border-toggl-purple bg-purple-50"
                : "border-gray-200 hover:border-gray-300"
            }`}
          >
            <div className="text-center">
              <div className="text-2xl mb-1">🌙</div>
              <div className="text-sm font-medium">Dark</div>
            </div>
          </button>

          <button
            onClick={() => handleChange("theme", "system")}
            className={`px-4 py-3 rounded-lg border-2 transition-all ${
              settings.theme === "system"
                ? "border-toggl-purple bg-purple-50"
                : "border-gray-200 hover:border-gray-300"
            }`}
          >
            <div className="text-center">
              <div className="text-2xl mb-1">💻</div>
              <div className="text-sm font-medium">System</div>
            </div>
          </button>
        </div>
        <p className="text-sm text-gray-500 mt-2">
          Choose your preferred theme or sync with your system settings
        </p>
      </div>

      <div className="border-t border-gray-200" />

      {/* Time Format */}
      <div>
        <label className="block font-medium text-gray-900 mb-2">
          Time format
        </label>
        <select
          value={settings.timeFormat}
          onChange={(e) => handleChange("timeFormat", e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-toggl-purple"
        >
          <option value="HH:MM:SS">Digital (00:00:00)</option>
          <option value="Hh Mm">Readable (0h 0m)</option>
        </select>
        <p className="text-sm text-gray-500 mt-1">
          How time durations are displayed throughout the app
        </p>
      </div>

      {/* Compact Mode */}
      <div>
        <div className="flex items-center justify-between">
          <div>
            <div className="font-medium text-gray-900">Compact mode</div>
            <div className="text-sm text-gray-500">
              Reduce window size and spacing for a more focused experience
            </div>
          </div>
          <label className="relative inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              className="sr-only peer"
              checked={settings.compactMode}
              onChange={(e) => handleChange("compactMode", e.target.checked)}
            />
            <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-toggl-purple/20 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-toggl-purple"></div>
          </label>
        </div>
      </div>
    </div>
  );
}


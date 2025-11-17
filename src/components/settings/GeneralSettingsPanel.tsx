import { useSettings } from "../../contexts/SettingsContext";
import { toast } from "sonner";
import ShortcutsHelp from "../ShortcutsHelp";

export default function GeneralSettingsPanel() {
  const { settings, updateSettings } = useSettings();

  const handleToggle = async (key: keyof typeof settings, value: boolean) => {
    try {
      await updateSettings({ [key]: value });
      toast.success("Setting updated");
    } catch (error) {
      toast.error("Failed to update setting");
    }
  };

  const handleSelect = async (key: keyof typeof settings, value: string) => {
    try {
      await updateSettings({ [key]: value });
      toast.success("Setting updated");
    } catch (error) {
      toast.error("Failed to update setting");
    }
  };

  return (
    <div className="space-y-6">
      {/* Start at Login */}
      <div className="flex items-center justify-between">
        <div>
          <div className="font-medium text-gray-900">Start app at login</div>
          <div className="text-sm text-gray-500">Launch automatically when your computer starts</div>
        </div>
        <label className="relative inline-flex items-center cursor-pointer">
          <input
            type="checkbox"
            className="sr-only peer"
            checked={settings.startAtLogin}
            onChange={(e) => handleToggle("startAtLogin", e.target.checked)}
          />
          <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-toggl-purple/20 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-toggl-purple"></div>
        </label>
      </div>

      <div className="border-t border-gray-200" />

      {/* Default View */}
      <div>
        <label className="block font-medium text-gray-900 mb-2">
          Default view on open
        </label>
        <select
          value={settings.defaultView}
          onChange={(e) => handleSelect("defaultView", e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-toggl-purple"
        >
          <option value="today">Today</option>
          <option value="week">Week</option>
          <option value="projects">Projects</option>
        </select>
        <p className="text-sm text-gray-500 mt-1">
          The view that opens when you launch the app
        </p>
      </div>

      {/* Default Mode */}
      <div>
        <label className="block font-medium text-gray-900 mb-2">
          Default timer mode
        </label>
        <select
          value={settings.defaultMode}
          onChange={(e) => handleSelect("defaultMode", e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-toggl-purple"
        >
          <option value="stopwatch">Stopwatch</option>
          <option value="pomodoro">Pomodoro</option>
        </select>
        <p className="text-sm text-gray-500 mt-1">
          The timer mode to use by default
        </p>
      </div>

      {/* Always on Top */}
      <div>
        <label className="block font-medium text-gray-900 mb-2">
          Always on top behavior
        </label>
        <div className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={settings.alwaysOnTop}
            onChange={(e) => handleToggle("alwaysOnTop", e.target.checked)}
            className="w-4 h-4 text-toggl-purple bg-gray-100 border-gray-300 rounded focus:ring-toggl-purple focus:ring-2"
          />
          <span className="text-gray-700">Enable always on top by default</span>
        </div>
        <p className="text-sm text-gray-500 mt-1">
          You can also toggle this from the header pin button
        </p>
      </div>

      <div className="border-t border-gray-200" />

      {/* Keyboard Shortcuts */}
      <div>
        <ShortcutsHelp />
      </div>
    </div>
  );
}


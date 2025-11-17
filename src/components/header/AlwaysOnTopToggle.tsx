import { useState, useEffect } from "react";
import { Pin } from "lucide-react";
import { getCurrentWindow } from "@tauri-apps/api/window";
import { toast } from "sonner";
import { useSettings } from "../../contexts/SettingsContext";

export default function AlwaysOnTopToggle() {
  const { settings, updateSettings } = useSettings();
  const [isAlwaysOnTop, setIsAlwaysOnTop] = useState(settings.alwaysOnTop);

  useEffect(() => {
    setIsAlwaysOnTop(settings.alwaysOnTop);
  }, [settings.alwaysOnTop]);

  const toggleAlwaysOnTop = async () => {
    try {
      const appWindow = getCurrentWindow();
      const newValue = !isAlwaysOnTop;
      await appWindow.setAlwaysOnTop(newValue);
      setIsAlwaysOnTop(newValue);
      await updateSettings({ alwaysOnTop: newValue });
      toast.success(newValue ? "Always on top enabled" : "Always on top disabled");
    } catch (error) {
      console.error("Failed to toggle always on top:", error);
      toast.error("Failed to toggle always on top");
    }
  };

  return (
    <button
      onClick={toggleAlwaysOnTop}
      className={`p-2 rounded-md transition-colors ${
        isAlwaysOnTop
          ? "bg-toggl-purple text-white"
          : "text-gray-600 hover:bg-gray-100"
      }`}
      title={isAlwaysOnTop ? "Always on top (enabled)" : "Always on top (disabled)"}
    >
      <Pin className={`w-4 h-4 ${isAlwaysOnTop ? "fill-current" : ""}`} />
    </button>
  );
}


import { Settings } from "lucide-react";
import { useUIState } from "../../contexts/UIStateContext";

export default function SettingsButton() {
  const { openModal } = useUIState();

  return (
    <button
      onClick={() => openModal("settings")}
      className="p-2 rounded-md text-gray-600 hover:bg-gray-100 transition-colors"
      title="Settings (Cmd+,)"
    >
      <Settings className="w-4 h-4" />
    </button>
  );
}


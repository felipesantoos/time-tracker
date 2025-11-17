import { Settings, Clock, Palette, Database } from "lucide-react";

type SettingsTab = "general" | "timer" | "appearance" | "data";

interface SettingsTabsProps {
  activeTab: SettingsTab;
  onTabChange: (tab: SettingsTab) => void;
}

export default function SettingsTabs({ activeTab, onTabChange }: SettingsTabsProps) {
  const tabs = [
    { id: "general" as const, label: "General", icon: Settings },
    { id: "timer" as const, label: "Timer", icon: Clock },
    { id: "appearance" as const, label: "Appearance", icon: Palette },
    { id: "data" as const, label: "Data", icon: Database },
  ];

  return (
    <nav className="space-y-1">
      {tabs.map((tab) => {
        const Icon = tab.icon;
        return (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            className={`w-full flex items-center gap-3 px-3 py-2 text-sm rounded-md transition-colors ${
              activeTab === tab.id
                ? "bg-toggl-purple text-white"
                : "text-gray-700 hover:bg-gray-100"
            }`}
          >
            <Icon className="w-4 h-4" />
            <span>{tab.label}</span>
          </button>
        );
      })}
    </nav>
  );
}


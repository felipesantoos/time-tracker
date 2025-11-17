import { useUIState } from "../../contexts/UIStateContext";

export default function ViewSwitch() {
  const { uiState, setActiveView } = useUIState();

  const views = [
    { id: "today" as const, label: "Today" },
    { id: "week" as const, label: "Week" },
    { id: "projects" as const, label: "Projects" },
  ];

  return (
    <div className="flex items-center gap-1 bg-gray-100 rounded-lg p-1">
      {views.map((view) => (
        <button
          key={view.id}
          onClick={() => setActiveView(view.id)}
          className={`px-3 py-1 text-sm rounded-md transition-colors ${
            uiState.activeView === view.id
              ? "bg-toggl-purple text-white"
              : "text-gray-600 hover:bg-gray-200"
          }`}
        >
          {view.label}
        </button>
      ))}
    </div>
  );
}


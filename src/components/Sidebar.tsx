import { Clock, FolderKanban, ListTodo, BarChart3 } from "lucide-react";

interface SidebarProps {
  activeView: string;
  onViewChange: (view: string) => void;
}

export default function Sidebar({ activeView, onViewChange }: SidebarProps) {
  const links = [
    { id: "timer", label: "Timer", icon: Clock },
    { id: "projects", label: "Projects", icon: FolderKanban },
    { id: "stats", label: "Reports", icon: BarChart3 },
  ];

  return (
    <div className="w-56 bg-white border-r border-gray-200 flex flex-col h-screen">
      <div className="p-4 border-b border-gray-200">
        <h1 className="text-xl font-bold text-toggl-dark">Time Tracker</h1>
      </div>

      <nav className="flex-1 p-3 space-y-1">
        {links.map((link) => {
          const Icon = link.icon;
          const isActive = activeView === link.id;
          
          return (
            <button
              key={link.id}
              onClick={() => onViewChange(link.id)}
              className={`sidebar-link w-full ${isActive ? 'active' : ''}`}
            >
              <Icon className="w-5 h-5" />
              <span>{link.label}</span>
            </button>
          );
        })}
      </nav>

      <div className="p-4 border-t border-gray-200 text-xs text-gray-500">
        <p>© 2025 Felipe Santos</p>
      </div>
    </div>
  );
}


import { Command } from "lucide-react";

export default function ShortcutsHelp() {
  const isMac = navigator.platform.toUpperCase().indexOf('MAC') >= 0;
  const modKey = isMac ? "⌘" : "Ctrl";

  const shortcuts = [
    { keys: ["Space"], description: "Start/Pause/Resume timer" },
    { keys: [modKey, "."], description: "Stop timer" },
    { keys: [modKey, ","], description: "Open settings" },
    { keys: [modKey, "P"], description: "Manage projects" },
    { keys: [modKey, "1/2/3"], description: "Switch views" },
    { keys: ["Esc"], description: "Close modal" },
  ];

  return (
    <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
      <div className="flex items-center gap-2 mb-3">
        <Command className="w-4 h-4 text-toggl-purple" />
        <h4 className="font-semibold text-sm text-gray-900">Keyboard Shortcuts</h4>
      </div>
      
      <div className="space-y-2">
        {shortcuts.map((shortcut, index) => (
          <div key={index} className="flex items-center justify-between text-sm">
            <span className="text-gray-700">{shortcut.description}</span>
            <div className="flex items-center gap-1">
              {shortcut.keys.map((key, keyIndex) => (
                <span key={keyIndex}>
                  <kbd className="px-2 py-1 text-xs font-semibold text-gray-800 bg-white border border-gray-300 rounded shadow-sm">
                    {key}
                  </kbd>
                  {keyIndex < shortcut.keys.length - 1 && (
                    <span className="mx-1 text-gray-500">+</span>
                  )}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}


import { Download, Upload, Database as DatabaseIcon } from "lucide-react";
import { toast } from "sonner";
import { getRecentSessions, getProjects } from "../../lib/db";

export default function DataSettingsPanel() {
  const handleExportCSV = async () => {
    try {
      const [sessions, projects] = await Promise.all([
        getRecentSessions(1000),
        getProjects(),
      ]);

      // Create CSV content
      const headers = ["Date", "Description", "Project", "Start Time", "End Time", "Duration (seconds)"];
      const rows = sessions.map((session) => {
        const project = projects.find((p) => p.id === session.project_id);
        const startDate = new Date(session.started_at * 1000);
        const endDate = session.ended_at ? new Date(session.ended_at * 1000) : null;
        
        return [
          startDate.toLocaleDateString(),
          session.description || "",
          project?.name || "",
          startDate.toLocaleTimeString(),
          endDate ? endDate.toLocaleTimeString() : "",
          session.duration_seconds || "",
        ].map((cell) => `"${cell}"`).join(",");
      });

      const csv = [headers.join(","), ...rows].join("\n");

      // Download CSV
      const blob = new Blob([csv], { type: "text/csv" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `time-tracker-export-${new Date().toISOString().split("T")[0]}.csv`;
      link.click();
      URL.revokeObjectURL(url);

      toast.success("Data exported successfully");
    } catch (error) {
      console.error("Export failed:", error);
      toast.error("Failed to export data");
    }
  };

  const handleExportJSON = async () => {
    try {
      const [sessions, projects] = await Promise.all([
        getRecentSessions(1000),
        getProjects(),
      ]);

      const data = {
        exportDate: new Date().toISOString(),
        projects,
        sessions,
      };

      // Download JSON
      const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `time-tracker-export-${new Date().toISOString().split("T")[0]}.json`;
      link.click();
      URL.revokeObjectURL(url);

      toast.success("Data exported successfully");
    } catch (error) {
      console.error("Export failed:", error);
      toast.error("Failed to export data");
    }
  };

  return (
    <div className="space-y-6">
      {/* Database Location */}
      <div>
        <label className="block font-medium text-gray-900 mb-2">
          Database location
        </label>
        <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg border border-gray-200">
          <DatabaseIcon className="w-5 h-5 text-gray-500" />
          <code className="text-sm text-gray-700 flex-1">
            ~/Library/Application Support/com.felipesantos.time-tracker/timetracker.db
          </code>
        </div>
        <p className="text-sm text-gray-500 mt-2">
          Your data is stored locally on your computer using SQLite
        </p>
      </div>

      <div className="border-t border-gray-200" />

      {/* Export Data */}
      <div>
        <h4 className="text-lg font-semibold text-gray-900 mb-4">Export Data</h4>
        
        <div className="space-y-3">
          <button
            onClick={handleExportCSV}
            className="w-full flex items-center gap-3 px-4 py-3 bg-white border-2 border-gray-200 rounded-lg hover:border-toggl-purple hover:bg-purple-50 transition-colors"
          >
            <Download className="w-5 h-5 text-toggl-purple" />
            <div className="flex-1 text-left">
              <div className="font-medium text-gray-900">Export as CSV</div>
              <div className="text-sm text-gray-500">Download your time entries in spreadsheet format</div>
            </div>
          </button>

          <button
            onClick={handleExportJSON}
            className="w-full flex items-center gap-3 px-4 py-3 bg-white border-2 border-gray-200 rounded-lg hover:border-toggl-purple hover:bg-purple-50 transition-colors"
          >
            <Download className="w-5 h-5 text-toggl-purple" />
            <div className="flex-1 text-left">
              <div className="font-medium text-gray-900">Export as JSON</div>
              <div className="text-sm text-gray-500">Download complete backup including projects</div>
            </div>
          </button>
        </div>
      </div>

      <div className="border-t border-gray-200" />

      {/* Import Data (Coming Soon) */}
      <div>
        <h4 className="text-lg font-semibold text-gray-900 mb-4">Import Data</h4>
        
        <button
          disabled
          className="w-full flex items-center gap-3 px-4 py-3 bg-gray-100 border-2 border-gray-200 rounded-lg opacity-50 cursor-not-allowed"
        >
          <Upload className="w-5 h-5 text-gray-500" />
          <div className="flex-1 text-left">
            <div className="font-medium text-gray-700">Import data</div>
            <div className="text-sm text-gray-500">Coming soon</div>
          </div>
        </button>
      </div>
    </div>
  );
}


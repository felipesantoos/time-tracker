import { useEffect, useState } from "react";
import { Toaster } from "sonner";
import Sidebar from "./components/Sidebar";
import TimerWidget from "./components/TimerWidget";
import TimeEntriesList from "./components/TimeEntriesList";
import ProjectList from "./components/ProjectList";
import WindowControls from "./components/WindowControls";
import Timer from "./components/Timer";
import { getProjects, getRecentSessions } from "./lib/db";
import type { Project, TimeSession } from "./lib/db";

type View = "timer" | "projects" | "stats";

function App() {
  const [activeView, setActiveView] = useState<View>("timer");
  const [projects, setProjects] = useState<Project[]>([]);
  const [sessions, setSessions] = useState<TimeSession[]>([]);
  const [showPomodoro, setShowPomodoro] = useState(false);
  const [continueProjectId, setContinueProjectId] = useState<number | null | undefined>(undefined);
  const [continueDescription, setContinueDescription] = useState<string | null | undefined>(undefined);
  const [autoStartTimer, setAutoStartTimer] = useState(false);

  const loadData = async () => {
    try {
      const [projectsData, sessionsData] = await Promise.all([
        getProjects(),
        getRecentSessions(50),
      ]);
      setProjects(projectsData);
      setSessions(sessionsData);
    } catch (error) {
      console.error("Failed to load data:", error);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleContinueSession = (projectId?: number | null, description?: string | null) => {
    // Switch to timer view and pre-populate with session data, then auto-start
    setContinueProjectId(projectId);
    setContinueDescription(description);
    setAutoStartTimer(true);
    setActiveView("timer");
    setShowPomodoro(false);
    
    // Reset the continue values after a short delay to allow the effect to trigger
    setTimeout(() => {
      setContinueProjectId(undefined);
      setContinueDescription(undefined);
      setAutoStartTimer(false);
    }, 100);
  };

  return (
    <div className="flex h-screen bg-toggl-bg overflow-hidden">
      <Toaster position="top-right" richColors />
      
      {/* Sidebar */}
      <Sidebar activeView={activeView} onViewChange={(view) => setActiveView(view as View)} />

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Bar */}
        <div className="bg-white border-b border-gray-200 px-6 py-3 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <h2 className="text-lg font-semibold text-toggl-dark">
              {activeView === "timer" && "Timer"}
              {activeView === "projects" && "Projects"}
              {activeView === "stats" && "Reports"}
            </h2>
            
            {activeView === "timer" && (
              <div className="flex items-center gap-2 ml-4">
                <button
                  onClick={() => setShowPomodoro(false)}
                  className={`px-3 py-1 text-sm rounded-md transition-colors ${
                    !showPomodoro
                      ? "bg-toggl-purple text-white"
                      : "text-gray-600 hover:bg-gray-100"
                  }`}
                >
                  Stopwatch
                </button>
                <button
                  onClick={() => setShowPomodoro(true)}
                  className={`px-3 py-1 text-sm rounded-md transition-colors ${
                    showPomodoro
                      ? "bg-toggl-purple text-white"
                      : "text-gray-600 hover:bg-gray-100"
                  }`}
                >
                  Pomodoro
                </button>
              </div>
            )}
          </div>

          <WindowControls />
        </div>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto">
          <div className="max-w-6xl mx-auto p-6">
            {activeView === "timer" && (
              <div className="space-y-6">
                {/* Timer Widget */}
                {!showPomodoro ? (
                  <TimerWidget
                    projects={projects}
                    onSessionSaved={loadData}
                    initialProjectId={continueProjectId}
                    initialDescription={continueDescription}
                    autoStart={autoStartTimer}
                  />
                ) : (
                  <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                    <Timer
                      projects={projects}
                      onRefresh={loadData}
                    />
                  </div>
                )}

                {/* Time Entries List */}
                <div>
                  <h3 className="text-lg font-semibold text-toggl-dark mb-4">
                    Recent Entries
                  </h3>
                  <TimeEntriesList
                    sessions={sessions}
                    projects={projects}
                    onRefresh={loadData}
                    onContinue={handleContinueSession}
                  />
                </div>
              </div>
            )}

            {activeView === "projects" && (
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <ProjectList projects={projects} onRefresh={loadData} />
              </div>
            )}

            {activeView === "stats" && (
              <div className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                    <div className="text-3xl font-bold text-toggl-purple">
                      {projects.length}
                    </div>
                    <div className="text-sm text-gray-600 mt-1">Projects</div>
                  </div>
                  
                  <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                    <div className="text-3xl font-bold text-toggl-dark">
                      {sessions.length}
                    </div>
                    <div className="text-sm text-gray-600 mt-1">Sessions</div>
                  </div>
                </div>

                <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                  <h3 className="text-lg font-semibold text-toggl-dark mb-4">
                    All Sessions
                  </h3>
                  <TimeEntriesList
                    sessions={sessions}
                    projects={projects}
                    onRefresh={loadData}
                    onContinue={handleContinueSession}
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;

import { useState } from "react";
import { useUIState } from "../../contexts/UIStateContext";
import { useProjects } from "../../contexts/ProjectsContext";
import { Timer, Clock, Keyboard, CheckCircle2, ArrowRight, ArrowLeft } from "lucide-react";
import { toast } from "sonner";

export default function OnboardingModal() {
  const { closeModal } = useUIState();
  const { createNewProject } = useProjects();
  const [step, setStep] = useState(0);
  const [projectName, setProjectName] = useState("");
  const [projectColor, setProjectColor] = useState("#9C27B0");

  const handleFinish = async () => {
    // Create first project if provided
    if (projectName.trim()) {
      try {
        await createNewProject({
          name: projectName,
          color: projectColor,
        });
        toast.success(`Project "${projectName}" created!`);
      } catch (error) {
        console.error("Failed to create project:", error);
      }
    }

    // Mark onboarding as complete
    localStorage.setItem("onboarding_completed", "true");
    closeModal();
  };

  const steps = [
    {
      title: "Welcome to Time Tracker! 👋",
      icon: <Timer className="w-16 h-16 text-toggl-purple" />,
      content: (
        <div className="space-y-4">
          <p className="text-lg text-gray-700">
            A powerful desktop app to track your time, manage projects, and boost productivity.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
            <div className="bg-purple-50 p-4 rounded-lg border border-purple-200">
              <Timer className="w-8 h-8 text-toggl-purple mb-2" />
              <h4 className="font-semibold text-sm">Stopwatch & Pomodoro</h4>
              <p className="text-xs text-gray-600 mt-1">Track time with flexible modes</p>
            </div>
            <div className="bg-purple-50 p-4 rounded-lg border border-purple-200">
              <Clock className="w-8 h-8 text-toggl-purple mb-2" />
              <h4 className="font-semibold text-sm">Projects & Limits</h4>
              <p className="text-xs text-gray-600 mt-1">Organize work with daily limits</p>
            </div>
            <div className="bg-purple-50 p-4 rounded-lg border border-purple-200">
              <Keyboard className="w-8 h-8 text-toggl-purple mb-2" />
              <h4 className="font-semibold text-sm">Keyboard Shortcuts</h4>
              <p className="text-xs text-gray-600 mt-1">Control everything from keyboard</p>
            </div>
          </div>
        </div>
      ),
    },
    {
      title: "Create Your First Project",
      icon: <CheckCircle2 className="w-16 h-16 text-toggl-green" />,
      content: (
        <div className="space-y-4">
          <p className="text-gray-700">
            Projects help you organize your time entries. You can set daily limits and track progress.
          </p>
          <div className="mt-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Project Name (Optional)
            </label>
            <input
              type="text"
              value={projectName}
              onChange={(e) => setProjectName(e.target.value)}
              placeholder="e.g., Client Work, Learning, Personal"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-toggl-purple"
            />
          </div>
          <div className="mt-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Project Color
            </label>
            <div className="flex gap-2">
              {["#9C27B0", "#E57373", "#66BB6A", "#42A5F5", "#FF9800", "#8D6E63"].map((color) => (
                <button
                  key={color}
                  onClick={() => setProjectColor(color)}
                  className={`w-10 h-10 rounded-full border-2 transition-all ${
                    projectColor === color ? "border-gray-900 scale-110" : "border-gray-300"
                  }`}
                  style={{ backgroundColor: color }}
                />
              ))}
            </div>
          </div>
          <p className="text-sm text-gray-500 mt-4">
            💡 Tip: You can skip this and create projects later from the Projects modal.
          </p>
        </div>
      ),
    },
    {
      title: "Pomodoro Technique",
      icon: <Clock className="w-16 h-16 text-toggl-red" />,
      content: (
        <div className="space-y-4">
          <p className="text-gray-700">
            The Pomodoro Technique helps you stay focused with timed work sessions and breaks.
          </p>
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 mt-4">
            <h4 className="font-semibold text-red-900 mb-3">How it works:</h4>
            <ol className="space-y-2 text-sm text-gray-700">
              <li className="flex items-start gap-2">
                <span className="flex-shrink-0 w-6 h-6 bg-toggl-red text-white rounded-full flex items-center justify-center text-xs font-bold">
                  1
                </span>
                <span>Work for 25 minutes (work session)</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="flex-shrink-0 w-6 h-6 bg-toggl-red text-white rounded-full flex items-center justify-center text-xs font-bold">
                  2
                </span>
                <span>Take a 5-minute break (short break)</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="flex-shrink-0 w-6 h-6 bg-toggl-red text-white rounded-full flex items-center justify-center text-xs font-bold">
                  3
                </span>
                <span>After 4 sessions, take a 15-minute long break</span>
              </li>
            </ol>
          </div>
          <p className="text-sm text-gray-600 mt-4">
            You can customize durations in Settings → Timer.
          </p>
        </div>
      ),
    },
    {
      title: "Keyboard Shortcuts",
      icon: <Keyboard className="w-16 h-16 text-toggl-purple" />,
      content: (
        <div className="space-y-4">
          <p className="text-gray-700">
            Control the timer and navigate the app without touching your mouse.
          </p>
          <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 mt-4">
            <div className="space-y-3">
              {[
                { keys: ["Space"], desc: "Start/Pause/Resume timer" },
                { keys: ["⌘", "."], desc: "Stop timer" },
                { keys: ["⌘", ","], desc: "Open settings" },
                { keys: ["⌘", "P"], desc: "Manage projects" },
                { keys: ["Esc"], desc: "Close modal" },
              ].map((shortcut, idx) => (
                <div key={idx} className="flex items-center justify-between">
                  <span className="text-sm text-gray-700">{shortcut.desc}</span>
                  <div className="flex items-center gap-1">
                    {shortcut.keys.map((key, keyIdx) => (
                      <span key={keyIdx}>
                        <kbd className="px-2 py-1 text-xs font-semibold text-gray-800 bg-white border border-gray-300 rounded shadow-sm">
                          {key}
                        </kbd>
                        {keyIdx < shortcut.keys.length - 1 && (
                          <span className="mx-1 text-gray-500">+</span>
                        )}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
          <p className="text-sm text-gray-600 mt-4">
            Find all shortcuts in Settings → General.
          </p>
        </div>
      ),
    },
  ];

  const currentStep = steps[step];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-50 animate-fade-in">
      {/* Backdrop */}
      <div className="absolute inset-0" onClick={() => {}} />

      {/* Modal */}
      <div className="relative w-full max-w-2xl bg-white rounded-2xl shadow-2xl overflow-hidden animate-scale-in">
        {/* Progress Bar */}
        <div className="h-1 bg-gray-200">
          <div
            className="h-full bg-toggl-purple transition-all duration-300"
            style={{ width: `${((step + 1) / steps.length) * 100}%` }}
          />
        </div>

        {/* Content */}
        <div className="p-8">
          <div className="flex flex-col items-center text-center mb-6">
            {currentStep.icon}
            <h2 className="text-2xl font-bold text-toggl-dark mt-4">
              {currentStep.title}
            </h2>
          </div>

          <div className="text-left">{currentStep.content}</div>

          {/* Navigation */}
          <div className="flex items-center justify-between mt-8 pt-6 border-t border-gray-200">
            <button
              onClick={() => setStep(Math.max(0, step - 1))}
              disabled={step === 0}
              className="flex items-center gap-2 px-4 py-2 text-gray-600 hover:text-gray-900 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Back
            </button>

            <div className="flex gap-2">
              {steps.map((_, idx) => (
                <div
                  key={idx}
                  className={`w-2 h-2 rounded-full transition-colors ${
                    idx === step ? "bg-toggl-purple" : "bg-gray-300"
                  }`}
                />
              ))}
            </div>

            {step < steps.length - 1 ? (
              <button
                onClick={() => setStep(step + 1)}
                className="flex items-center gap-2 px-6 py-2 bg-toggl-purple text-white rounded-lg hover:bg-purple-700 transition-colors"
              >
                Next
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                onClick={handleFinish}
                className="flex items-center gap-2 px-6 py-2 bg-toggl-green text-white rounded-lg hover:bg-green-600 transition-colors"
              >
                <CheckCircle2 className="w-4 h-4" />
                Get Started
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}


import TodayTotalIndicator from "../footer/TodayTotalIndicator";
import ProjectLimitIndicator from "../footer/ProjectLimitIndicator";
import PomodoroCycleIndicator from "../footer/PomodoroCycleIndicator";
import LimitWarningBadge from "../footer/LimitWarningBadge";
import WindowControls from "../WindowControls";

export default function AppFooter() {
  return (
    <footer className="bg-white border-t border-black/10 px-6 py-2 flex items-center justify-between text-sm">
      <div className="flex items-center gap-4">
        <TodayTotalIndicator />
        <ProjectLimitIndicator />
      </div>

      <div className="flex items-center gap-4">
        <PomodoroCycleIndicator />
        <LimitWarningBadge />
        <WindowControls />
      </div>
    </footer>
  );
}


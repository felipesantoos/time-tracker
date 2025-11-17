import AppTitle from "../header/AppTitle";
import StatusIndicator from "../header/StatusIndicator";
import ProjectSelector from "../header/ProjectSelector";
import ViewSwitch from "../header/ViewSwitch";
import AlwaysOnTopToggle from "../header/AlwaysOnTopToggle";
import SettingsButton from "../header/SettingsButton";
import WindowControls from "../WindowControls";

export default function AppHeader() {
  return (
    <header className="bg-white border-b border-gray-200 px-6 py-3 flex items-center justify-between">
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2">
          <AppTitle />
          <StatusIndicator />
        </div>
        <ProjectSelector />
        <ViewSwitch />
      </div>

      <div className="flex items-center gap-2">
        <AlwaysOnTopToggle />
        <SettingsButton />
        <WindowControls />
      </div>
    </header>
  );
}


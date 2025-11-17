import { ReactNode } from "react";
import Sidebar from "../components/Sidebar";
import AppFooter from "../components/layout/AppFooter";
import TimerHeader from "../components/header/TimerHeader";
import { useUIState } from "../contexts/UIStateContext";
import { SidebarProvider, SidebarInset } from "../components/ui/sidebar";

interface MainLayoutProps {
  children: ReactNode;
}

export default function MainLayout({ children }: MainLayoutProps) {
  const { uiState, setActiveView, openModal } = useUIState();

  return (
    <SidebarProvider>
      <Sidebar 
        activeView={uiState.activeView}
        onViewChange={(view) => setActiveView(view as any)}
        onSettingsClick={() => openModal("settings")}
      />
      <SidebarInset className="flex flex-col overflow-hidden">
        {/* Timer Header - Always visible */}
        <TimerHeader />

        {/* Main content */}
        <div className="flex-1 overflow-hidden">
          {children}
        </div>

        {/* Footer */}
        <AppFooter />
      </SidebarInset>
    </SidebarProvider>
  );
}

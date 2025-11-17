import { createContext, useContext, useState, ReactNode } from "react";

type View = "today" | "week" | "projects";
type Modal = "projects" | "settings" | "onboarding" | null;

interface UIState {
  activeView: View;
  activeModal: Modal;
  onboardingCompleted: boolean;
  sidebarCollapsed: boolean;
}

interface UIStateContextType {
  uiState: UIState;
  setActiveView: (view: View) => void;
  openModal: (modal: Exclude<Modal, null>) => void;
  closeModal: () => void;
  completeOnboarding: () => void;
  toggleSidebar: () => void;
}

const UIStateContext = createContext<UIStateContextType | undefined>(undefined);

export function UIStateProvider({ children }: { children: ReactNode }) {
  const [uiState, setUIState] = useState<UIState>({
    activeView: "today",
    activeModal: null,
    onboardingCompleted: localStorage.getItem("onboarding_completed") === "true",
    sidebarCollapsed: false,
  });

  const setActiveView = (view: View) => {
    setUIState((prev) => ({ ...prev, activeView: view }));
  };

  const openModal = (modal: Exclude<Modal, null>) => {
    setUIState((prev) => ({ ...prev, activeModal: modal }));
  };

  const closeModal = () => {
    setUIState((prev) => ({ ...prev, activeModal: null }));
  };

  const completeOnboarding = () => {
    localStorage.setItem("onboarding_completed", "true");
    setUIState((prev) => ({ ...prev, onboardingCompleted: true, activeModal: null }));
  };

  const toggleSidebar = () => {
    setUIState((prev) => ({ ...prev, sidebarCollapsed: !prev.sidebarCollapsed }));
  };

  return (
    <UIStateContext.Provider
      value={{
        uiState,
        setActiveView,
        openModal,
        closeModal,
        completeOnboarding,
        toggleSidebar,
      }}
    >
      {children}
    </UIStateContext.Provider>
  );
}

export function useUIState() {
  const context = useContext(UIStateContext);
  if (!context) {
    throw new Error("useUIState must be used within UIStateProvider");
  }
  return context;
}


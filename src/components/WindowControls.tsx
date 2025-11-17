import { getCurrentWindow, LogicalSize } from "@tauri-apps/api/window";
import { Maximize, Minimize, Square, RectangleHorizontal, Pin, PinOff } from "lucide-react";
import { toast } from "sonner";
import { useState, useEffect } from "react";

type WindowMode = 'maximize' | 'half' | 'quarter' | 'float';

export default function WindowControls() {
  const appWindow = getCurrentWindow();
  const [isAlwaysOnTop, setIsAlwaysOnTop] = useState(false);
  const [windowMode, setWindowMode] = useState<WindowMode>('float');

  const setMaximize = async () => {
    try {
      await appWindow.maximize();
      setWindowMode('maximize');
      toast.success("Window maximized");
    } catch (error) {
      console.error("Failed to maximize:", error);
      toast.error("Failed to maximize");
    }
  };

  const setHalfWidth = async () => {
    try {
      await appWindow.unmaximize();
      const screenWidth = window.screen.availWidth;
      const screenHeight = window.screen.availHeight;
      
      const newSize = new LogicalSize(Math.floor(screenWidth / 2), screenHeight);
      
      await appWindow.setSize(newSize);
      await appWindow.center();
      setWindowMode('half');
      toast.success("Half width mode");
    } catch (error) {
      console.error("Failed to set half width:", error);
      toast.error(`Failed: ${error}`);
    }
  };

  const setQuarter = async () => {
    try {
      await appWindow.unmaximize();
      const screenWidth = window.screen.availWidth;
      const screenHeight = window.screen.availHeight;
      
      const newSize = new LogicalSize(
        Math.floor(screenWidth / 2), 
        Math.floor(screenHeight / 2)
      );
      
      await appWindow.setSize(newSize);
      await appWindow.center();
      setWindowMode('quarter');
      toast.success("Quarter size mode");
    } catch (error) {
      console.error("Failed to set quarter size:", error);
      toast.error(`Failed: ${error}`);
    }
  };

  const setFloating = async () => {
    try {
      await appWindow.unmaximize();
      
      const newSize = new LogicalSize(800, 700);
      
      await appWindow.setSize(newSize);
      await appWindow.center();
      setWindowMode('float');
      toast.success("Floating mode");
    } catch (error) {
      console.error("Failed to set floating:", error);
      toast.error(`Failed: ${error}`);
    }
  };

  const toggleAlwaysOnTop = async () => {
    try {
      const newState = !isAlwaysOnTop;
      await appWindow.setAlwaysOnTop(newState);
      setIsAlwaysOnTop(newState);
      localStorage.setItem('alwaysOnTop', newState.toString());
      toast.success(newState ? "Always on top enabled" : "Always on top disabled");
    } catch (error) {
      console.error("Failed to toggle always on top:", error);
      toast.error("Failed to toggle always on top");
    }
  };

  // Load saved preference on mount
  useEffect(() => {
    const loadPreference = async () => {
      const savedPref = localStorage.getItem('alwaysOnTop');
      if (savedPref !== null) {
        const pref = savedPref === 'true';
        setIsAlwaysOnTop(pref);
        try {
          await appWindow.setAlwaysOnTop(pref);
        } catch (error) {
          console.error("Failed to apply saved preference:", error);
        }
      }
    };
    loadPreference();
  }, [appWindow]);

  return (
    <div className="flex items-center gap-1 p-1.5 bg-black/5 rounded-lg border border-black/10">
      <span className="text-xs text-black/60 mr-1 hidden sm:inline">Size:</span>
      
      <button
        onClick={setMaximize}
        className={`flex items-center justify-center p-1.5 text-xs rounded transition-colors cursor-pointer ${
          windowMode === 'maximize'
            ? 'text-white bg-black hover:bg-black/90 border border-black'
            : 'text-black bg-white hover:bg-black/5 border border-black/20'
        }`}
        title="Maximize"
      >
        <Maximize className="w-3.5 h-3.5" />
        <span className="ml-1 hidden md:inline">Max</span>
      </button>

      <button
        onClick={setHalfWidth}
        className={`flex items-center justify-center p-1.5 text-xs rounded transition-colors cursor-pointer ${
          windowMode === 'half'
            ? 'text-white bg-black hover:bg-black/90 border border-black'
            : 'text-black bg-white hover:bg-black/5 border border-black/20'
        }`}
        title="Half width"
      >
        <RectangleHorizontal className="w-3.5 h-3.5" />
        <span className="ml-1 hidden md:inline">1/2</span>
      </button>

      <button
        onClick={setQuarter}
        className={`flex items-center justify-center p-1.5 text-xs rounded transition-colors cursor-pointer ${
          windowMode === 'quarter'
            ? 'text-white bg-black hover:bg-black/90 border border-black'
            : 'text-black bg-white hover:bg-black/5 border border-black/20'
        }`}
        title="Quarter size"
      >
        <Square className="w-3.5 h-3.5" />
        <span className="ml-1 hidden md:inline">1/4</span>
      </button>

      <button
        onClick={setFloating}
        className={`flex items-center justify-center p-1.5 text-xs rounded transition-colors cursor-pointer ${
          windowMode === 'float'
            ? 'text-white bg-black hover:bg-black/90 border border-black'
            : 'text-black bg-white hover:bg-black/5 border border-black/20'
        }`}
        title="Floating window"
      >
        <Minimize className="w-3.5 h-3.5" />
        <span className="ml-1 hidden md:inline">Float</span>
      </button>

      <div className="h-6 w-px bg-black/20 mx-1"></div>
      
      <button
        onClick={toggleAlwaysOnTop}
        className={`flex items-center justify-center p-1.5 text-xs rounded transition-colors cursor-pointer ${
          isAlwaysOnTop 
            ? 'text-white bg-black hover:bg-black/90 border border-black' 
            : 'text-black/60 bg-white hover:bg-black/5 border border-black/20'
        }`}
        title={isAlwaysOnTop ? "Disable always on top" : "Enable always on top"}
      >
        {isAlwaysOnTop ? (
          <Pin className="w-3.5 h-3.5" />
        ) : (
          <PinOff className="w-3.5 h-3.5" />
        )}
        <span className="ml-1 hidden lg:inline text-xs">
          {isAlwaysOnTop ? 'Pinned' : 'Pin'}
        </span>
      </button>
    </div>
  );
}


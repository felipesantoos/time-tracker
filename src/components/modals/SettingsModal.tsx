import { useState } from "react";
import { useUIState } from "../../contexts/UIStateContext";
import GeneralSettingsPanel from "../settings/GeneralSettingsPanel";
import TimerSettingsPanel from "../settings/TimerSettingsPanel";
import AppearanceSettingsPanel from "../settings/AppearanceSettingsPanel";
import DataSettingsPanel from "../settings/DataSettingsPanel";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";

type SettingsTab = "general" | "timer" | "appearance" | "data";

export default function SettingsModal() {
  const { closeModal } = useUIState();
  const [activeTab, setActiveTab] = useState<SettingsTab>("general");

  return (
    <Dialog open={true} onOpenChange={closeModal}>
      <DialogContent className="max-w-3xl max-h-[90vh] border-black/10">
        <DialogHeader>
          <DialogTitle className="text-black">Settings</DialogTitle>
        </DialogHeader>
        
        <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as SettingsTab)} className="flex-1">
          <TabsList className="grid w-full grid-cols-4 border-black/10">
            <TabsTrigger value="general" className="text-black/60 data-[state=active]:text-white">General</TabsTrigger>
            <TabsTrigger value="timer" className="text-black/60 data-[state=active]:text-white">Timer</TabsTrigger>
            <TabsTrigger value="appearance" className="text-black/60 data-[state=active]:text-white">Appearance</TabsTrigger>
            <TabsTrigger value="data" className="text-black/60 data-[state=active]:text-white">Data</TabsTrigger>
          </TabsList>
          
          <div className="overflow-y-auto max-h-[calc(90vh-200px)] pr-2 mt-6">
            <TabsContent value="general" className="mt-0">
              <GeneralSettingsPanel />
            </TabsContent>
            <TabsContent value="timer" className="mt-0">
              <TimerSettingsPanel />
            </TabsContent>
            <TabsContent value="appearance" className="mt-0">
              <AppearanceSettingsPanel />
            </TabsContent>
            <TabsContent value="data" className="mt-0">
              <DataSettingsPanel />
            </TabsContent>
          </div>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
}

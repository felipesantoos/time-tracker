import DescriptionInput from "./DescriptionInput";
import TimerControls from "./TimerControls";
import ProjectLimitProgress from "./ProjectLimitProgress";
import { Card } from "@/components/ui/card";

export default function TimerPanel() {
  return (
    <div className="flex-1 p-8 overflow-y-auto bg-white">
      <div className="max-w-3xl mx-auto">
        <Card className="p-8 border-black/10">
          <DescriptionInput />
          
          <div className="mt-8">
            <TimerControls />
          </div>

          <div className="mt-8">
            <ProjectLimitProgress />
          </div>
        </Card>
      </div>
    </div>
  );
}

import { useUIState } from "../../contexts/UIStateContext";
import { useProjects } from "../../contexts/ProjectsContext";
import ProjectList from "../ProjectList";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

export default function ProjectsModal() {
  const { closeModal } = useUIState();
  const { projects, refreshProjects } = useProjects();

  return (
    <Dialog open={true} onOpenChange={closeModal}>
      <DialogContent className="max-w-4xl max-h-[90vh] border-black/10">
        <DialogHeader>
          <DialogTitle className="text-black">Manage Projects</DialogTitle>
        </DialogHeader>
        <div className="overflow-y-auto max-h-[calc(90vh-120px)] pr-2">
          <ProjectList projects={projects} onRefresh={refreshProjects} />
        </div>
      </DialogContent>
    </Dialog>
  );
}

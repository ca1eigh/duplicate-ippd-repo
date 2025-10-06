import { X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { GanttView } from "./views/GanttView";
import { ResourceView } from "./views/ResourceView";
import { ConfigView } from "./views/ConfigView";
import { DatabaseView } from "./views/DatabaseView";

interface EditorPanelProps {
  viewName: string;
  viewType: string;
  projectName: string;
  onClose: () => void;
}

export const EditorPanel = ({ viewName, viewType, projectName, onClose }: EditorPanelProps) => {
  const renderView = () => {
    switch (viewType) {
      case "gantt":
        return <GanttView projectName={projectName} />;
      case "resource":
        return <ResourceView projectName={projectName} />;
      case "config":
        return <ConfigView projectName={projectName} />;
      case "database":
        return <DatabaseView projectName={projectName} />;
      default:
        return (
          <div className="h-full flex items-center justify-center">
            <p className="text-muted-foreground">Unknown view type</p>
          </div>
        );
    }
  };

  return (
    <div className="h-full flex flex-col bg-[hsl(var(--editor-background))]">
      <div className="h-10 bg-[hsl(var(--tab-active))] border-b border-[hsl(var(--panel-border))] flex items-center justify-between px-4">
        <span className="text-sm font-mono text-foreground/90">
          {projectName} / {viewName}
        </span>
        <Button
          variant="ghost"
          size="icon"
          className="h-6 w-6 hover:bg-muted"
          onClick={onClose}
        >
          <X className="h-4 w-4" />
        </Button>
      </div>
      <div className="flex-1 overflow-hidden">
        {renderView()}
      </div>
    </div>
  );
};

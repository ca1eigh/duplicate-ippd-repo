import { useState } from "react";
import { FileCode2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface EmptyCanvasProps {
  onViewDrop: (viewName: string, viewType: string, projectName: string) => void;
}

export const EmptyCanvas = ({ onViewDrop }: EmptyCanvasProps) => {
  const [isDragOver, setIsDragOver] = useState(false);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = () => {
    setIsDragOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const data = e.dataTransfer?.getData("application/json");
    if (data) {
      const dragData = JSON.parse(data);
      if (dragData.viewName && dragData.viewType && dragData.projectName) {
        onViewDrop(dragData.viewName, dragData.viewType, dragData.projectName);
      }
    }
    setIsDragOver(false);
  };

  return (
    <div
      className={cn(
        "h-full flex items-center justify-center bg-[hsl(var(--editor-background))] transition-colors",
        isDragOver && "bg-primary/10 border-2 border-primary border-dashed"
      )}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
    >
      <div className="text-center space-y-2">
        <FileCode2 className="h-16 w-16 mx-auto text-muted-foreground/50" />
        <p className="text-lg text-muted-foreground">Select a view to open</p>
        <p className="text-sm text-muted-foreground/70">
          Click or drag any view from the project explorer
        </p>
      </div>
    </div>
  );
};

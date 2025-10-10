import { useState } from "react";
import { FileCode2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { DropZone } from "./DropZone";

interface EmptyCanvasProps {
  onViewDrop: (viewName: string, viewType: string, projectName: string, position: "top" | "bottom" | "left" | "right" | "center") => void;
}

export const EmptyCanvas = ({ onViewDrop }: EmptyCanvasProps) => {
  const [dragOver, setDragOver] = useState<"top" | "bottom" | "left" | "right" | "center" | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const width = rect.width;
    const height = rect.height;

    const threshold = 0.25;

    if (y < height * threshold) {
      setDragOver("top");
    } else if (y > height * (1 - threshold)) {
      setDragOver("bottom");
    } else if (x < width * threshold) {
      setDragOver("left");
    } else if (x > width * (1 - threshold)) {
      setDragOver("right");
    } else {
      setDragOver("center");
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const data = e.dataTransfer?.getData("application/json");
    if (data && dragOver) {
      const dragData = JSON.parse(data);
      if (dragData.viewName && dragData.viewType && dragData.projectName) {
        onViewDrop(dragData.viewName, dragData.viewType, dragData.projectName, dragOver);
      }
    }
    setDragOver(null);
    setIsDragging(false);
  };

  return (
    <div
      className="h-full flex items-center justify-center bg-[hsl(var(--editor-background))] relative"
      onDragEnter={() => setIsDragging(true)}
      onDragLeave={(e) => {
        if (e.currentTarget === e.target) {
          setIsDragging(false);
          setDragOver(null);
        }
      }}
      onDragOver={handleDragOver}
      onDrop={handleDrop}
    >
      <div className="text-center space-y-2">
        <FileCode2 className="h-16 w-16 mx-auto text-muted-foreground/50" />
        <p className="text-lg text-muted-foreground">Select a view to open</p>
        <p className="text-sm text-muted-foreground/70">
          Click or drag any view from the project explorer
        </p>
      </div>
      
      {isDragging && (
        <div className="absolute inset-0 pointer-events-none z-50">
          <DropZone position="top" isActive={dragOver === "top"} />
          <DropZone position="bottom" isActive={dragOver === "bottom"} />
          <DropZone position="left" isActive={dragOver === "left"} />
          <DropZone position="right" isActive={dragOver === "right"} />
          <DropZone position="center" isActive={dragOver === "center"} />
        </div>
      )}
    </div>
  );
};

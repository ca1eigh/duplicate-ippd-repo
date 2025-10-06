import { cn } from "@/lib/utils";

interface DropZoneProps {
  position: "top" | "bottom" | "left" | "right" | "center";
  isActive: boolean;
}

export const DropZone = ({ position, isActive }: DropZoneProps) => {
  const getPositionClasses = () => {
    switch (position) {
      case "top":
        return "top-0 left-0 right-0 h-1/4";
      case "bottom":
        return "bottom-0 left-0 right-0 h-1/4";
      case "left":
        return "top-0 bottom-0 left-0 w-1/4";
      case "right":
        return "top-0 bottom-0 right-0 w-1/4";
      case "center":
        return "top-1/4 bottom-1/4 left-1/4 right-1/4";
    }
  };

  return (
    <div
      className={cn(
        "absolute pointer-events-none transition-all",
        getPositionClasses(),
        isActive ? "bg-primary/20 border-2 border-primary" : "opacity-0"
      )}
    />
  );
};

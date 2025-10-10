import { useState } from "react";
import { TabGroup } from "./TabGroup";
import { DropZone } from "./DropZone";
import { GanttView } from "../views/GanttView";
import { ResourceView } from "../views/ResourceView";
import { ConfigView } from "../views/ConfigView";
import { DatabaseView } from "../views/DatabaseView";

interface Tab {
  id: string;
  viewName: string;
  viewType: string;
  projectName: string;
}

interface PanelContainerProps {
  panelId: string;
  tabs: Tab[];
  activeTabId: string;
  onTabSelect: (panelId: string, tabId: string) => void;
  onTabClose: (panelId: string, tabId: string) => void;
  onDragStart: (tab: Tab) => void;
  onDrop: (panelId: string, position: "top" | "bottom" | "left" | "right" | "center", tab: Tab, sourcePanelId: string) => void;
}

export const PanelContainer = ({
  panelId,
  tabs,
  activeTabId,
  onTabSelect,
  onTabClose,
  onDragStart,
  onDrop,
}: PanelContainerProps) => {
  const [dragOver, setDragOver] = useState<"top" | "bottom" | "left" | "right" | "center" | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  const activeTab = tabs.find((t) => t.id === activeTabId);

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

  const handleDrop = (position: "top" | "bottom" | "left" | "right" | "center", e: React.DragEvent) => {
    const data = e.dataTransfer?.getData("application/json");
    if (data) {
      const dragData = JSON.parse(data);
      
      // Check if this is a drag from the sidebar (has viewName) or from a tab (has tab object)
      if (dragData.viewName && dragData.viewType && dragData.projectName) {
        // Dragging from sidebar - create new tab
        const newTab: Tab = {
          id: `${dragData.projectName}-${dragData.viewType}`,
          viewName: dragData.viewName,
          viewType: dragData.viewType,
          projectName: dragData.projectName,
        };
        onDrop(panelId, position, newTab, "");
      } else if (dragData.tab && dragData.sourcePanelId) {
        // Dragging from existing tab
        onDrop(panelId, position, dragData.tab, dragData.sourcePanelId);
      }
    }
    setDragOver(null);
    setIsDragging(false);
  };

  const renderView = () => {
    if (!activeTab) return null;
    
    switch (activeTab.viewType) {
      case "gantt":
        return <GanttView projectName={activeTab.projectName} />;
      case "resource":
        return <ResourceView projectName={activeTab.projectName} />;
      case "config":
        return <ConfigView projectName={activeTab.projectName} />;
      case "database":
        return <DatabaseView projectName={activeTab.projectName} />;
      default:
        return null;
    }
  };

  return (
    <div className="h-full flex flex-col bg-[hsl(var(--editor-background))] relative">
      <TabGroup
        tabs={tabs}
        activeTabId={activeTabId}
        panelId={panelId}
        onTabSelect={(tabId) => onTabSelect(panelId, tabId)}
        onTabClose={(tabId) => onTabClose(panelId, tabId)}
        onDragStart={onDragStart}
      />
      
      <div
        className="flex-1 overflow-hidden relative"
        onDragEnter={() => setIsDragging(true)}
        onDragLeave={(e) => {
          if (e.currentTarget === e.target) {
            setIsDragging(false);
            setDragOver(null);
          }
        }}
        onDragOver={handleDragOver}
        onDrop={(e) => {
          if (dragOver) {
            handleDrop(dragOver, e);
          }
        }}
      >
        {renderView()}
        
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
    </div>
  );
};

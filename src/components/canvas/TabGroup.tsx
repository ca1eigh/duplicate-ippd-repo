import { X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface Tab {
  id: string;
  viewName: string;
  viewType: string;
  projectName: string;
}

interface TabGroupProps {
  tabs: Tab[];
  activeTabId: string;
  panelId: string;
  onTabSelect: (tabId: string) => void;
  onTabClose: (tabId: string) => void;
  onDragStart: (tab: Tab) => void;
}

export const TabGroup = ({ tabs, activeTabId, panelId, onTabSelect, onTabClose, onDragStart }: TabGroupProps) => {
  return (
    <div className="h-10 bg-[hsl(var(--tab-inactive))] border-b border-[hsl(var(--panel-border))] flex items-center overflow-x-auto">
      {tabs.map((tab) => (
        <div
          key={tab.id}
          draggable
          onDragStart={(e) => {
            e.dataTransfer.effectAllowed = "move";
            e.dataTransfer.setData("application/json", JSON.stringify({ tab, sourcePanelId: panelId }));
            onDragStart(tab);
          }}
          className={cn(
            "group flex items-center gap-2 px-3 h-full border-r border-[hsl(var(--panel-border))] cursor-pointer transition-colors shrink-0",
            activeTabId === tab.id
              ? "bg-[hsl(var(--tab-active))] text-foreground"
              : "bg-[hsl(var(--tab-inactive))] text-foreground/70 hover:bg-[hsl(var(--hover))]"
          )}
          onClick={() => onTabSelect(tab.id)}
        >
          <span className="text-sm font-mono whitespace-nowrap">
            {tab.projectName} / {tab.viewName}
          </span>
          <Button
            variant="ghost"
            size="icon"
            className="h-5 w-5 p-0 hover:bg-muted opacity-0 group-hover:opacity-100 transition-opacity"
            onClick={(e) => {
              e.stopPropagation();
              onTabClose(tab.id);
            }}
          >
            <X className="h-3 w-3" />
          </Button>
        </div>
      ))}
    </div>
  );
};

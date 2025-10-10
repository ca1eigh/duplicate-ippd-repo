import { useState } from "react";
import { Panel, PanelGroup, PanelResizeHandle } from "react-resizable-panels";
import { Sidebar } from "@/components/Sidebar";
import { CanvasLayout } from "@/components/canvas/CanvasLayout";
import { ChatBot } from "@/components/ChatBot";
import { LogOut, Bot } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { useNavigate } from "react-router-dom";

export default function WorkspacePage() {
  const navigate = useNavigate();
  const [showAIAssistant, setShowAIAssistant] = useState(true);

  const handleViewOpen = (viewName: string, viewType: string, projectName: string) => {
    if ((window as any).canvasAddView) {
      (window as any).canvasAddView(viewName, viewType, projectName);
    }
  };

  return (
    <div className="h-screen flex flex-col">
      <div className="h-12 bg-[hsl(var(--sidebar-background))] border-b border-[hsl(var(--sidebar-border))] flex items-center justify-between px-4">
        <h1 className="text-lg font-semibold">Project Workspace</h1>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <Bot className="h-4 w-4 text-muted-foreground" />
            <Label htmlFor="ai-toggle" className="text-sm cursor-pointer">
              AI Assistant
            </Label>
            <Switch
              id="ai-toggle"
              checked={showAIAssistant}
              onCheckedChange={setShowAIAssistant}
            />
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => navigate("/projects")}
          >
            <LogOut className="mr-2 h-4 w-4" />
            Back to Projects
          </Button>
        </div>
      </div>
      <div className="flex-1 overflow-hidden">
        <PanelGroup direction="horizontal">
          <Panel defaultSize={15} minSize={10} maxSize={30}>
            <Sidebar onViewOpen={handleViewOpen} />
          </Panel>
          <PanelResizeHandle className="w-[1px] bg-[hsl(var(--panel-border))]" />
          <Panel defaultSize={showAIAssistant ? 60 : 85} minSize={30}>
            <CanvasLayout onViewOpen={handleViewOpen} />
          </Panel>
          {showAIAssistant && (
            <>
              <PanelResizeHandle className="w-[1px] bg-[hsl(var(--panel-border))]" />
              <Panel defaultSize={25} minSize={20} maxSize={40}>
                <ChatBot />
              </Panel>
            </>
          )}
        </PanelGroup>
      </div>
    </div>
  );
}

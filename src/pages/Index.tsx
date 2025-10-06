import { useRef, useEffect } from "react";
import { Panel, PanelGroup, PanelResizeHandle } from "react-resizable-panels";
import { Sidebar } from "@/components/Sidebar";
import { ChatBot } from "@/components/ChatBot";
import { CanvasLayout } from "@/components/canvas/CanvasLayout";
import { FileCode2 } from "lucide-react";

const Index = () => {
  const canvasRef = useRef<{ addView: (viewName: string, viewType: string, projectName: string) => void }>();

  const handleViewOpen = (viewName: string, viewType: string, projectName: string) => {
    // Call the canvas layout's addView method
    if ((window as any).canvasAddView) {
      (window as any).canvasAddView(viewName, viewType, projectName);
    }
  };

  return (
    <div className="h-screen w-full flex flex-col bg-background">
      {/* Title Bar */}
      <div className="h-10 bg-[hsl(var(--editor-gutter))] border-b border-[hsl(var(--panel-border))] flex items-center px-4">
        <div className="flex items-center gap-2">
          <FileCode2 className="h-5 w-5 text-primary" />
          <span className="text-sm font-semibold">Lovable Canvas</span>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-hidden">
        <PanelGroup direction="horizontal">
          {/* File Explorer Sidebar */}
          <Panel defaultSize={15} minSize={10} maxSize={30}>
            <Sidebar onViewOpen={handleViewOpen} />
          </Panel>

          <PanelResizeHandle className="w-[1px] bg-[hsl(var(--panel-border))] hover:bg-primary transition-colors" />

          {/* Editor Canvas */}
          <Panel defaultSize={60} minSize={30}>
            <CanvasLayout onViewOpen={handleViewOpen} />
          </Panel>

          <PanelResizeHandle className="w-[1px] bg-[hsl(var(--panel-border))] hover:bg-primary transition-colors" />

          {/* ChatBot Panel */}
          <Panel defaultSize={25} minSize={15} maxSize={40}>
            <ChatBot />
          </Panel>
        </PanelGroup>
      </div>
    </div>
  );
};

export default Index;

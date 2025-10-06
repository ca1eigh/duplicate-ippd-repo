import { useState } from "react";
import { Panel, PanelGroup, PanelResizeHandle } from "react-resizable-panels";
import { Sidebar } from "@/components/Sidebar";
import { ChatBot } from "@/components/ChatBot";
import { EditorPanel } from "@/components/EditorPanel";
import { FileCode2 } from "lucide-react";

const Index = () => {
  const [openFiles, setOpenFiles] = useState<string[]>([]);

  const handleFileOpen = (fileName: string) => {
    if (!openFiles.includes(fileName)) {
      setOpenFiles([...openFiles, fileName]);
    }
  };

  const handleFileClose = (fileName: string) => {
    setOpenFiles(openFiles.filter((f) => f !== fileName));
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
            <Sidebar onFileOpen={handleFileOpen} />
          </Panel>

          <PanelResizeHandle className="w-[1px] bg-[hsl(var(--panel-border))] hover:bg-primary transition-colors" />

          {/* Editor Canvas */}
          <Panel defaultSize={60} minSize={30}>
            <div className="h-full">
              {openFiles.length === 0 ? (
                <div className="h-full flex items-center justify-center bg-[hsl(var(--editor-background))]">
                  <div className="text-center space-y-2">
                    <FileCode2 className="h-16 w-16 mx-auto text-muted-foreground/50" />
                    <p className="text-lg text-muted-foreground">
                      Select a file to open
                    </p>
                    <p className="text-sm text-muted-foreground/70">
                      Click on any file in the explorer to view it here
                    </p>
                  </div>
                </div>
              ) : (
                <PanelGroup direction="vertical">
                  {openFiles.map((file, index) => (
                    <div key={file}>
                      <Panel defaultSize={100 / openFiles.length} minSize={10}>
                        <EditorPanel
                          fileName={file}
                          onClose={() => handleFileClose(file)}
                        />
                      </Panel>
                      {index < openFiles.length - 1 && (
                        <PanelResizeHandle className="h-[1px] bg-[hsl(var(--panel-border))] hover:bg-primary transition-colors" />
                      )}
                    </div>
                  ))}
                </PanelGroup>
              )}
            </div>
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

import { X } from "lucide-react";
import { Button } from "@/components/ui/button";

interface EditorPanelProps {
  fileName: string;
  onClose: () => void;
}

export const EditorPanel = ({ fileName, onClose }: EditorPanelProps) => {
  const getFileContent = (name: string) => {
    // Demo content based on file type
    if (name.endsWith(".tsx") || name.endsWith(".ts")) {
      return `import React from 'react';

export const ${name.replace(/\.(tsx|ts)/, "")} = () => {
  return (
    <div className="p-4">
      <h1>Hello from ${name}</h1>
    </div>
  );
};`;
    } else if (name.endsWith(".json")) {
      return `{
  "name": "vscode-canvas",
  "version": "1.0.0",
  "description": "VS Code style canvas UI"
}`;
    } else if (name.endsWith(".css")) {
      return `body {
  margin: 0;
  font-family: system-ui, sans-serif;
  background: hsl(var(--background));
  color: hsl(var(--foreground));
}`;
    } else {
      return `# ${name}\n\nThis is a demo file viewer.\nIn a real application, this would display the actual file content.`;
    }
  };

  return (
    <div className="h-full flex flex-col bg-[hsl(var(--editor-background))]">
      <div className="h-10 bg-[hsl(var(--tab-active))] border-b border-[hsl(var(--panel-border))] flex items-center justify-between px-4">
        <span className="text-sm font-mono text-foreground/90">{fileName}</span>
        <Button
          variant="ghost"
          size="icon"
          className="h-6 w-6 hover:bg-muted"
          onClick={onClose}
        >
          <X className="h-4 w-4" />
        </Button>
      </div>
      <div className="flex-1 overflow-auto">
        <pre className="p-4 text-sm font-mono text-foreground/80 leading-relaxed">
          {getFileContent(fileName)}
        </pre>
      </div>
    </div>
  );
};

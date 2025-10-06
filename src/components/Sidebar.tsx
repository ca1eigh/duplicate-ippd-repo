import { useState } from "react";
import { ChevronRight, ChevronDown, File, Folder, FolderOpen } from "lucide-react";
import { cn } from "@/lib/utils";

interface FileNode {
  name: string;
  type: "file" | "folder";
  children?: FileNode[];
}

const fileStructure: FileNode[] = [
  {
    name: "src",
    type: "folder",
    children: [
      {
        name: "components",
        type: "folder",
        children: [
          { name: "Canvas.tsx", type: "file" },
          { name: "Sidebar.tsx", type: "file" },
          { name: "ChatBot.tsx", type: "file" },
        ],
      },
      {
        name: "pages",
        type: "folder",
        children: [
          { name: "Index.tsx", type: "file" },
        ],
      },
      { name: "App.tsx", type: "file" },
      { name: "index.css", type: "file" },
    ],
  },
  {
    name: "public",
    type: "folder",
    children: [
      { name: "favicon.ico", type: "file" },
    ],
  },
  { name: "package.json", type: "file" },
  { name: "README.md", type: "file" },
];

interface FileTreeItemProps {
  node: FileNode;
  level: number;
  onFileClick: (fileName: string) => void;
}

const FileTreeItem = ({ node, level, onFileClick }: FileTreeItemProps) => {
  const [isOpen, setIsOpen] = useState(level === 0);

  const handleClick = () => {
    if (node.type === "folder") {
      setIsOpen(!isOpen);
    } else {
      onFileClick(node.name);
    }
  };

  return (
    <div>
      <div
        className={cn(
          "flex items-center gap-1 py-1 px-2 cursor-pointer hover:bg-[hsl(var(--hover))] transition-colors text-sm",
          "text-foreground/90 hover:text-foreground"
        )}
        style={{ paddingLeft: `${level * 12 + 8}px` }}
        onClick={handleClick}
      >
        {node.type === "folder" ? (
          <>
            {isOpen ? (
              <ChevronDown className="h-3 w-3 shrink-0" />
            ) : (
              <ChevronRight className="h-3 w-3 shrink-0" />
            )}
            {isOpen ? (
              <FolderOpen className="h-4 w-4 shrink-0 text-primary" />
            ) : (
              <Folder className="h-4 w-4 shrink-0 text-primary" />
            )}
          </>
        ) : (
          <>
            <div className="w-3" />
            <File className="h-4 w-4 shrink-0 text-muted-foreground" />
          </>
        )}
        <span className="truncate font-mono">{node.name}</span>
      </div>
      {node.type === "folder" && isOpen && node.children && (
        <div>
          {node.children.map((child, index) => (
            <FileTreeItem
              key={`${child.name}-${index}`}
              node={child}
              level={level + 1}
              onFileClick={onFileClick}
            />
          ))}
        </div>
      )}
    </div>
  );
};

interface SidebarProps {
  onFileOpen: (fileName: string) => void;
}

export const Sidebar = ({ onFileOpen }: SidebarProps) => {
  return (
    <div className="h-full bg-sidebar border-r border-sidebar-border flex flex-col">
      <div className="px-4 py-3 border-b border-sidebar-border">
        <h2 className="text-xs font-semibold uppercase tracking-wider text-sidebar-foreground/70">
          Explorer
        </h2>
      </div>
      <div className="flex-1 overflow-auto py-2">
        {fileStructure.map((node, index) => (
          <FileTreeItem
            key={`${node.name}-${index}`}
            node={node}
            level={0}
            onFileClick={onFileOpen}
          />
        ))}
      </div>
    </div>
  );
};

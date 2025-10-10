import { useState } from "react";
import { ChevronRight, ChevronDown, File, Folder, FolderOpen, Plus, FolderPlus, Layers, Package } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";

interface ViewNode {
  name: string;
  type: "view";
  viewType: "gantt" | "resource" | "config" | "database";
}

interface ProjectNode {
  name: string;
  type: "project";
  views: ViewNode[];
}

interface GroupNode {
  name: string;
  type: "group";
  projects: ProjectNode[];
}

const projectStructure: GroupNode[] = [
  {
    name: "Grouped Projects",
    type: "group",
    projects: [
      {
        name: "Project Alpha",
        type: "project",
        views: [
          { name: "Gantt Chart", type: "view", viewType: "gantt" },
          { name: "Resource Availability", type: "view", viewType: "resource" },
          { name: "Configurations", type: "view", viewType: "config" },
          { name: "Database View", type: "view", viewType: "database" },
        ],
      },
      {
        name: "Project Beta",
        type: "project",
        views: [
          { name: "Gantt Chart", type: "view", viewType: "gantt" },
          { name: "Resource Availability", type: "view", viewType: "resource" },
          { name: "Configurations", type: "view", viewType: "config" },
          { name: "Database View", type: "view", viewType: "database" },
        ],
      },
    ],
  },
];

interface ProjectTreeItemProps {
  node: GroupNode | ProjectNode | ViewNode;
  level: number;
  onViewClick: (viewName: string, viewType: string, projectName: string) => void;
  projectContext?: string;
}

const ProjectTreeItem = ({ node, level, onViewClick, projectContext = "" }: ProjectTreeItemProps) => {
  const [isOpen, setIsOpen] = useState(level === 0);
  const [isDragging, setIsDragging] = useState(false);

  const handleClick = () => {
    if (node.type === "view") {
      onViewClick(node.name, node.viewType, projectContext);
    } else {
      setIsOpen(!isOpen);
    }
  };

  const handleDragStart = (e: React.DragEvent) => {
    if (node.type === "view") {
      setIsDragging(true);
      e.dataTransfer.effectAllowed = "copy";
      e.dataTransfer.setData("application/json", JSON.stringify({
        viewName: node.name,
        viewType: node.viewType,
        projectName: projectContext
      }));
    }
  };

  const handleDragEnd = () => {
    setIsDragging(false);
  };

  const isClickable = node.type === "view";
  const isDraggable = node.type === "view";
  
  const getIcon = () => {
    if (node.type === "group") {
      return isOpen ? (
        <Layers className="h-4 w-4 shrink-0 text-primary" />
      ) : (
        <Layers className="h-4 w-4 shrink-0 text-primary" />
      );
    }
    if (node.type === "project") {
      return isOpen ? (
        <FolderOpen className="h-4 w-4 shrink-0 text-primary" />
      ) : (
        <Folder className="h-4 w-4 shrink-0 text-primary" />
      );
    }
    return <File className="h-4 w-4 shrink-0 text-accent" />;
  };
  
  return (
    <div>
      <div
        className={cn(
          "flex items-center gap-1 py-1 px-2 transition-colors text-sm",
          "text-foreground/90",
          isClickable && "cursor-pointer hover:bg-[hsl(var(--hover))] hover:text-foreground",
          !isClickable && "cursor-default",
          isDragging && "opacity-50"
        )}
        style={{ paddingLeft: `${level * 12 + 8}px` }}
        onClick={handleClick}
        draggable={isDraggable}
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
      >
        {node.type !== "view" && (
          <>
            {isOpen ? (
              <ChevronDown className="h-3 w-3 shrink-0" />
            ) : (
              <ChevronRight className="h-3 w-3 shrink-0" />
            )}
          </>
        )}
        {node.type === "view" && <div className="w-3" />}
        {getIcon()}
        <span className="truncate font-mono">{node.name}</span>
      </div>
      {node.type === "group" && isOpen && (
        <div>
          {node.projects.map((project, index) => (
            <ProjectTreeItem
              key={`${project.name}-${index}`}
              node={project}
              level={level + 1}
              onViewClick={onViewClick}
              projectContext={project.name}
            />
          ))}
        </div>
      )}
      {node.type === "project" && isOpen && (
        <div>
          {node.views.map((view, index) => (
            <ProjectTreeItem
              key={`${view.name}-${index}`}
              node={view}
              level={level + 1}
              onViewClick={onViewClick}
              projectContext={projectContext}
            />
          ))}
        </div>
      )}
    </div>
  );
};

interface SidebarProps {
  onViewOpen: (viewName: string, viewType: string, projectName: string) => void;
}

export const Sidebar = ({ onViewOpen }: SidebarProps) => {
  const [isHeaderHovered, setIsHeaderHovered] = useState(false);

  const handleNewProjectGroup = () => {
    console.log("Create new project group");
    // TODO: Implement create project group logic
  };

  const handleNewProject = () => {
    console.log("Create new project");
    // TODO: Implement create project logic
  };

  return (
    <div className="h-full bg-sidebar border-r border-sidebar-border flex flex-col">
      <div 
        className="px-4 py-3 border-b border-sidebar-border flex items-center justify-between group"
        onMouseEnter={() => setIsHeaderHovered(true)}
        onMouseLeave={() => setIsHeaderHovered(false)}
      >
        <h2 className="text-xs font-semibold uppercase tracking-wider text-sidebar-foreground/70">
          Projects
        </h2>
        <TooltipProvider>
          <div className={cn(
            "flex items-center gap-1 transition-opacity",
            isHeaderHovered ? "opacity-100" : "opacity-0"
          )}>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-5 w-5"
                  onClick={handleNewProjectGroup}
                >
                  <FolderPlus className="h-3.5 w-3.5" />
                </Button>
              </TooltipTrigger>
              <TooltipContent side="right">
                <p>New Project Group</p>
              </TooltipContent>
            </Tooltip>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-5 w-5"
                  onClick={handleNewProject}
                >
                  <Plus className="h-3.5 w-3.5" />
                </Button>
              </TooltipTrigger>
              <TooltipContent side="right">
                <p>New Project</p>
              </TooltipContent>
            </Tooltip>
          </div>
        </TooltipProvider>
      </div>
      <div className="flex-1 overflow-auto py-2">
        {projectStructure.map((group, index) => (
          <ProjectTreeItem
            key={`${group.name}-${index}`}
            node={group}
            level={0}
            onViewClick={onViewOpen}
          />
        ))}
      </div>
    </div>
  );
};

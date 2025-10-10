import { useState } from "react";
import { ChevronRight, ChevronDown, File, Folder, FolderOpen, Plus, FolderPlus, Layers, FolderInput } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { ContextMenu, ContextMenuContent, ContextMenuItem, ContextMenuTrigger } from "@/components/ui/context-menu";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";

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

const initialProjectStructure: GroupNode[] = [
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

const standaloneProjects: ProjectNode[] = [
  {
    name: "Project Gamma",
    type: "project",
    views: [
      { name: "Gantt Chart", type: "view", viewType: "gantt" },
      { name: "Resource Availability", type: "view", viewType: "resource" },
      { name: "Configurations", type: "view", viewType: "config" },
      { name: "Database View", type: "view", viewType: "database" },
    ],
  },
];

interface ProjectTreeItemProps {
  node: GroupNode | ProjectNode | ViewNode;
  level: number;
  onViewClick: (viewName: string, viewType: string, projectName: string) => void;
  projectContext?: string;
  onRename?: (oldName: string, newName: string, type: "group" | "project") => void;
  onRemove?: (name: string, type: "group" | "project") => void;
  groupContext?: string;
}

const ProjectTreeItem = ({ node, level, onViewClick, projectContext = "", onRename, onRemove, groupContext = "" }: ProjectTreeItemProps) => {
  const [isOpen, setIsOpen] = useState(level === 0);
  const [isDragging, setIsDragging] = useState(false);
  const [renameDialogOpen, setRenameDialogOpen] = useState(false);
  const [newName, setNewName] = useState("");
  const { toast } = useToast();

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
    } else if (node.type === "project") {
      setIsDragging(true);
      e.dataTransfer.effectAllowed = "move";
      e.dataTransfer.setData("application/json", JSON.stringify({
        type: "project",
        projectName: node.name,
        sourceGroup: groupContext
      }));
    }
  };

  const handleDragEnd = () => {
    setIsDragging(false);
  };

  const handleRename = () => {
    setNewName(node.name);
    setRenameDialogOpen(true);
  };

  const handleRenameConfirm = () => {
    if (newName && newName !== node.name && onRename) {
      const nodeType = node.type === "group" ? "group" : "project";
      onRename(node.name, newName, nodeType);
      toast({
        title: `${nodeType === "group" ? "Group" : "Project"} renamed`,
        description: `"${node.name}" has been renamed to "${newName}"`,
      });
    }
    setRenameDialogOpen(false);
  };

  const handleRemove = () => {
    if (onRemove) {
      const nodeType = node.type === "group" ? "group" : "project";
      onRemove(node.name, nodeType);
      toast({
        title: `${nodeType === "group" ? "Group" : "Project"} removed`,
        description: `"${node.name}" has been removed from the workspace`,
      });
    }
  };

  const isClickable = node.type === "view";
  const isDraggable = node.type === "view" || node.type === "project";
  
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
  
  const treeItem = (
    <div>
      <div
        className={cn(
          "flex items-center gap-1 py-1 px-2 transition-colors text-sm",
          "text-foreground/90",
          isClickable && "cursor-pointer hover:bg-[hsl(var(--hover))] hover:text-foreground",
          !isClickable && node.type === "project" && "cursor-move hover:bg-[hsl(var(--hover))] hover:text-foreground",
          !isClickable && node.type === "group" && "cursor-default",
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
              onRename={onRename}
              onRemove={onRemove}
              groupContext={node.name}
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
              onRename={onRename}
              onRemove={onRemove}
            />
          ))}
        </div>
      )}
    </div>
  );

  // Wrap with context menu for groups and projects
  if (node.type === "group" || node.type === "project") {
    return (
      <>
        <ContextMenu>
          <ContextMenuTrigger asChild>
            {treeItem}
          </ContextMenuTrigger>
          <ContextMenuContent>
            <ContextMenuItem onClick={handleRename}>
              Rename {node.type === "group" ? "Group" : "Project"}
            </ContextMenuItem>
            <ContextMenuItem onClick={handleRemove}>
              Remove from Workspace
            </ContextMenuItem>
          </ContextMenuContent>
        </ContextMenu>
        
        <Dialog open={renameDialogOpen} onOpenChange={setRenameDialogOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Rename {node.type === "group" ? "Group" : "Project"}</DialogTitle>
              <DialogDescription>
                Enter a new name for "{node.name}"
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid gap-2">
                <Label htmlFor="name">Name</Label>
                <Input
                  id="name"
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      handleRenameConfirm();
                    }
                  }}
                />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setRenameDialogOpen(false)}>
                Cancel
              </Button>
              <Button onClick={handleRenameConfirm}>Rename</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </>
    );
  }

  return treeItem;
};

interface SidebarProps {
  onViewOpen: (viewName: string, viewType: string, projectName: string) => void;
}

export const Sidebar = ({ onViewOpen }: SidebarProps) => {
  const [isHeaderHovered, setIsHeaderHovered] = useState(false);
  const [groups, setGroups] = useState<GroupNode[]>(initialProjectStructure);
  const [standalone, setStandalone] = useState<ProjectNode[]>(standaloneProjects);
  const [dragOverGroup, setDragOverGroup] = useState<string | null>(null);
  const [dragOverStandalone, setDragOverStandalone] = useState(false);
  const { toast } = useToast();

  const handleNewProjectGroup = () => {
    console.log("Create new project group");
    toast({
      title: "Create Project Group",
      description: "This feature will be implemented soon.",
    });
  };

  const handleNewProject = () => {
    console.log("Create new project");
    toast({
      title: "Create New Project",
      description: "This feature will be implemented soon.",
    });
  };

  const handleAddExistingProject = () => {
    console.log("Add existing project");
    toast({
      title: "Add Existing Project",
      description: "This feature will be implemented soon.",
    });
  };

  const handleRename = (oldName: string, newName: string, type: "group" | "project") => {
    if (type === "group") {
      setGroups(prev => prev.map(g => 
        g.name === oldName ? { ...g, name: newName } : g
      ));
    } else {
      // Rename in groups
      setGroups(prev => prev.map(g => ({
        ...g,
        projects: g.projects.map(p => 
          p.name === oldName ? { ...p, name: newName } : p
        )
      })));
      // Rename in standalone
      setStandalone(prev => prev.map(p =>
        p.name === oldName ? { ...p, name: newName } : p
      ));
    }
  };

  const handleRemove = (name: string, type: "group" | "project") => {
    if (type === "group") {
      setGroups(prev => prev.filter(g => g.name !== name));
    } else {
      // Remove from groups
      setGroups(prev => prev.map(g => ({
        ...g,
        projects: g.projects.filter(p => p.name !== name)
      })));
      // Remove from standalone
      setStandalone(prev => prev.filter(p => p.name !== name));
    }
  };

  const handleGroupDragOver = (e: React.DragEvent, groupName: string) => {
    e.preventDefault();
    const data = e.dataTransfer?.getData("application/json");
    if (data) {
      try {
        const dragData = JSON.parse(data);
        if (dragData.type === "project") {
          setDragOverGroup(groupName);
        }
      } catch {}
    }
  };

  const handleGroupDrop = (e: React.DragEvent, targetGroupName: string) => {
    e.preventDefault();
    setDragOverGroup(null);
    
    const data = e.dataTransfer?.getData("application/json");
    if (data) {
      try {
        const dragData = JSON.parse(data);
        if (dragData.type === "project") {
          const projectName = dragData.projectName;
          const sourceGroup = dragData.sourceGroup;
          
          // Find the project
          let project: ProjectNode | null = null;
          if (sourceGroup) {
            const group = groups.find(g => g.name === sourceGroup);
            project = group?.projects.find(p => p.name === projectName) || null;
          } else {
            project = standalone.find(p => p.name === projectName) || null;
          }
          
          if (project && targetGroupName !== sourceGroup) {
            // Remove from source
            if (sourceGroup) {
              setGroups(prev => prev.map(g => 
                g.name === sourceGroup
                  ? { ...g, projects: g.projects.filter(p => p.name !== projectName) }
                  : g
              ));
            } else {
              setStandalone(prev => prev.filter(p => p.name !== projectName));
            }
            
            // Add to target group
            setGroups(prev => prev.map(g =>
              g.name === targetGroupName
                ? { ...g, projects: [...g.projects, project!] }
                : g
            ));
            
            toast({
              title: "Project moved",
              description: `"${projectName}" has been moved to "${targetGroupName}"`,
            });
          }
        }
      } catch {}
    }
  };

  const handleStandaloneDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    const data = e.dataTransfer?.getData("application/json");
    if (data) {
      try {
        const dragData = JSON.parse(data);
        if (dragData.type === "project") {
          setDragOverStandalone(true);
        }
      } catch {}
    }
  };

  const handleStandaloneDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOverStandalone(false);
    
    const data = e.dataTransfer?.getData("application/json");
    if (data) {
      try {
        const dragData = JSON.parse(data);
        if (dragData.type === "project") {
          const projectName = dragData.projectName;
          const sourceGroup = dragData.sourceGroup;
          
          if (!sourceGroup) return; // Already standalone
          
          // Find the project
          const group = groups.find(g => g.name === sourceGroup);
          const project = group?.projects.find(p => p.name === projectName);
          
          if (project) {
            // Remove from source group
            setGroups(prev => prev.map(g => 
              g.name === sourceGroup
                ? { ...g, projects: g.projects.filter(p => p.name !== projectName) }
                : g
            ));
            
            // Add to standalone
            setStandalone(prev => [...prev, project]);
            
            toast({
              title: "Project moved",
              description: `"${projectName}" has been moved out of "${sourceGroup}"`,
            });
          }
        }
      } catch {}
    }
  };

  return (
    <div 
      className="h-full bg-sidebar border-r border-sidebar-border flex flex-col group"
      onMouseEnter={() => setIsHeaderHovered(true)}
      onMouseLeave={() => setIsHeaderHovered(false)}
    >
      <div 
        className="px-4 py-3 border-b border-sidebar-border flex items-center justify-between"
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
            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-5 w-5"
                  onClick={handleAddExistingProject}
                >
                  <FolderInput className="h-3.5 w-3.5" />
                </Button>
              </TooltipTrigger>
              <TooltipContent side="right">
                <p>Add Existing Project</p>
              </TooltipContent>
            </Tooltip>
          </div>
        </TooltipProvider>
      </div>
      <div className="flex-1 overflow-auto py-2">
        {groups.map((group, index) => (
            <div
              key={`${group.name}-${index}`}
              onDragOver={(e) => handleGroupDragOver(e, group.name)}
              onDragLeave={() => setDragOverGroup(null)}
              onDrop={(e) => handleGroupDrop(e, group.name)}
              className={cn(
                "transition-colors",
                dragOverGroup === group.name && "bg-primary/10"
              )}
            >
              <ProjectTreeItem
                node={group}
                level={0}
                onViewClick={onViewOpen}
                onRename={handleRename}
                onRemove={handleRemove}
              />
          </div>
        ))}
        
        <div
          className={cn(
            "mt-2 pt-2 border-t border-sidebar-border transition-colors min-h-[60px]",
            dragOverStandalone && "bg-primary/10",
            standalone.length === 0 && "flex items-center justify-center"
          )}
          onDragOver={handleStandaloneDragOver}
          onDragLeave={() => setDragOverStandalone(false)}
          onDrop={handleStandaloneDrop}
        >
          {standalone.length > 0 ? (
            standalone.map((project, index) => (
              <ProjectTreeItem
                key={`${project.name}-${index}`}
                node={project}
                level={0}
                onViewClick={onViewOpen}
                projectContext={project.name}
                onRename={handleRename}
                onRemove={handleRemove}
              />
            ))
          ) : (
            <p className="text-xs text-muted-foreground/50 italic">
              Drag projects here to remove from groups
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

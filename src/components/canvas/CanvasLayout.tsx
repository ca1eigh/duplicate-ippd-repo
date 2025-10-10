import { useState } from "react";
import { Panel, PanelGroup, PanelResizeHandle } from "react-resizable-panels";
import { PanelContainer } from "./PanelContainer";
import { EmptyCanvas } from "./EmptyCanvas";

interface Tab {
  id: string;
  viewName: string;
  viewType: string;
  projectName: string;
}

interface PanelData {
  id: string;
  tabs: Tab[];
  activeTabId: string;
}

interface LayoutNode {
  type: "panel" | "split";
  id: string;
  direction?: "horizontal" | "vertical";
  children?: LayoutNode[];
  panelData?: PanelData;
}

interface CanvasLayoutProps {
  onViewOpen: (viewName: string, viewType: string, projectName: string) => void;
}

export const CanvasLayout = ({ onViewOpen }: CanvasLayoutProps) => {
  const [layout, setLayout] = useState<LayoutNode>({
    type: "panel",
    id: "root",
    panelData: {
      id: "root",
      tabs: [],
      activeTabId: "",
    },
  });

  const [draggedTab, setDraggedTab] = useState<Tab | null>(null);

  // Add a new view to the layout
  const addView = (viewName: string, viewType: string, projectName: string, position?: "top" | "bottom" | "left" | "right" | "center") => {
    const newTab: Tab = {
      id: `${projectName}-${viewType}`,
      viewName,
      viewType,
      projectName,
    };

    setLayout((prev) => {
      // If there are no tabs yet and a specific position is provided
      if (prev.type === "panel" && prev.panelData && prev.panelData.tabs.length === 0 && position && position !== "center") {
        const direction = position === "top" || position === "bottom" ? "vertical" : "horizontal";
        const newPanelId = `panel-${Date.now()}`;
        
        const newPanel: LayoutNode = {
          type: "panel",
          id: newPanelId,
          panelData: {
            id: newPanelId,
            tabs: [newTab],
            activeTabId: newTab.id,
          },
        };
        
        const emptyPanel: LayoutNode = {
          type: "panel",
          id: `empty-${Date.now()}`,
          panelData: {
            id: `empty-${Date.now()}`,
            tabs: [],
            activeTabId: "",
          },
        };
        
        const isAfter = position === "bottom" || position === "right";
        
        return {
          type: "split",
          id: `split-${Date.now()}`,
          direction,
          children: isAfter ? [emptyPanel, newPanel] : [newPanel, emptyPanel],
        };
      }
      
      // Default behavior: add to existing panel or create first tab
      const updated = { ...prev };
      if (updated.type === "panel" && updated.panelData) {
        const existingTab = updated.panelData.tabs.find((t) => t.id === newTab.id);
        if (!existingTab) {
          updated.panelData.tabs = [...updated.panelData.tabs, newTab];
        }
        updated.panelData.activeTabId = newTab.id;
      }
      return updated;
    });
  };

  // Handle tab selection
  const handleTabSelect = (panelId: string, tabId: string) => {
    setLayout((prev) => {
      const updatePanel = (node: LayoutNode): LayoutNode => {
        if (node.type === "panel" && node.id === panelId && node.panelData) {
          return {
            ...node,
            panelData: {
              ...node.panelData,
              activeTabId: tabId,
            },
          };
        }
        if (node.type === "split" && node.children) {
          return {
            ...node,
            children: node.children.map(updatePanel),
          };
        }
        return node;
      };
      return updatePanel(prev);
    });
  };

  // Handle tab close
  const handleTabClose = (panelId: string, tabId: string) => {
    setLayout((prev) => {
      const updatePanel = (node: LayoutNode): LayoutNode | null => {
        if (node.type === "panel" && node.id === panelId && node.panelData) {
          const newTabs = node.panelData.tabs.filter((t) => t.id !== tabId);
          const newActiveId =
            node.panelData.activeTabId === tabId
              ? newTabs.length > 0
                ? newTabs[0].id
                : ""
              : node.panelData.activeTabId;
          
          // If no tabs left, return null to remove this panel
          if (newTabs.length === 0) {
            return null;
          }
          
          return {
            ...node,
            panelData: {
              ...node.panelData,
              tabs: newTabs,
              activeTabId: newActiveId,
            },
          };
        }
        
        if (node.type === "split" && node.children) {
          const updatedChildren = node.children
            .map(updatePanel)
            .filter((child): child is LayoutNode => child !== null);
          
          // If only one child remains, collapse the split
          if (updatedChildren.length === 1) {
            return updatedChildren[0];
          }
          
          // If no children remain, remove the split
          if (updatedChildren.length === 0) {
            return null;
          }
          
          return {
            ...node,
            children: updatedChildren,
          };
        }
        
        return node;
      };
      
      const updated = updatePanel(prev);
      
      // If everything was removed, reset to empty root panel
      if (updated === null) {
        return {
          type: "panel",
          id: "root",
          panelData: {
            id: "root",
            tabs: [],
            activeTabId: "",
          },
        };
      }
      
      return updated;
    });
  };

  // Handle drop on panel
  const handleDrop = (
    panelId: string,
    position: "top" | "bottom" | "left" | "right" | "center",
    tab: Tab,
    sourcePanelId: string
  ) => {
    // First, remove the tab from its source panel (unless dropping in center of same panel)
    const shouldRemoveFromSource = !(position === "center" && panelId === sourcePanelId);
    
    if (shouldRemoveFromSource) {
      setLayout((prev) => {
        const removeTabFromPanel = (node: LayoutNode): LayoutNode | null => {
          if (node.type === "panel" && node.id === sourcePanelId && node.panelData) {
            const newTabs = node.panelData.tabs.filter((t) => t.id !== tab.id);
            const newActiveId =
              node.panelData.activeTabId === tab.id
                ? newTabs.length > 0
                  ? newTabs[0].id
                  : ""
                : node.panelData.activeTabId;
            
            // If no tabs left, return null to remove this panel
            if (newTabs.length === 0) {
              return null;
            }
            
            return {
              ...node,
              panelData: {
                ...node.panelData,
                tabs: newTabs,
                activeTabId: newActiveId,
              },
            };
          }
          
          if (node.type === "split" && node.children) {
            const updatedChildren = node.children
              .map(removeTabFromPanel)
              .filter((child): child is LayoutNode => child !== null);
            
            // If only one child remains, collapse the split
            if (updatedChildren.length === 1) {
              return updatedChildren[0];
            }
            
            // If no children remain, remove the split
            if (updatedChildren.length === 0) {
              return null;
            }
            
            return {
              ...node,
              children: updatedChildren,
            };
          }
          
          return node;
        };
        
        const updated = removeTabFromPanel(prev);
        
        // If everything was removed, reset to empty root panel
        if (updated === null) {
          return {
            type: "panel",
            id: "root",
            panelData: {
              id: "root",
              tabs: [],
              activeTabId: "",
            },
          };
        }
        
        return updated;
      });
    }
    
    // Then add the tab to the target panel
    if (position === "center") {
      // Add to existing panel as a new tab
      setLayout((prev) => {
        const updatePanel = (node: LayoutNode): LayoutNode => {
          if (node.type === "panel" && node.id === panelId && node.panelData) {
            const existingTab = node.panelData.tabs.find((t) => t.id === tab.id);
            if (!existingTab) {
              return {
                ...node,
                panelData: {
                  ...node.panelData,
                  tabs: [...node.panelData.tabs, tab],
                  activeTabId: tab.id,
                },
              };
            }
            return {
              ...node,
              panelData: {
                ...node.panelData,
                activeTabId: tab.id,
              },
            };
          }
          if (node.type === "split" && node.children) {
            return {
              ...node,
              children: node.children.map(updatePanel),
            };
          }
          return node;
        };
        return updatePanel(prev);
      });
    } else {
      // Create a split
      const direction = position === "top" || position === "bottom" ? "vertical" : "horizontal";
      const newPanelId = `panel-${Date.now()}`;
      
      setLayout((prev) => {
        const updatePanel = (node: LayoutNode): LayoutNode => {
          if (node.type === "panel" && node.id === panelId) {
            const newPanel: LayoutNode = {
              type: "panel",
              id: newPanelId,
              panelData: {
                id: newPanelId,
                tabs: [tab],
                activeTabId: tab.id,
              },
            };

            const isAfter = position === "bottom" || position === "right";
            
            return {
              type: "split",
              id: `split-${Date.now()}`,
              direction,
              children: isAfter ? [node, newPanel] : [newPanel, node],
            };
          }
          if (node.type === "split" && node.children) {
            return {
              ...node,
              children: node.children.map(updatePanel),
            };
          }
          return node;
        };
        return updatePanel(prev);
      });
    }
  };

  // Render the layout tree
  const renderLayout = (node: LayoutNode): JSX.Element => {
    if (node.type === "panel" && node.panelData) {
      if (node.panelData.tabs.length === 0) {
        return <EmptyCanvas onViewDrop={(viewName, viewType, projectName, position) => addView(viewName, viewType, projectName, position)} />;
      }

      return (
        <PanelContainer
          panelId={node.id}
          tabs={node.panelData.tabs}
          activeTabId={node.panelData.activeTabId}
          onTabSelect={handleTabSelect}
          onTabClose={handleTabClose}
          onDragStart={setDraggedTab}
          onDrop={handleDrop}
        />
      );
    }

    if (node.type === "split" && node.children) {
      return (
        <PanelGroup direction={node.direction === "horizontal" ? "horizontal" : "vertical"}>
          {node.children.map((child, index) => (
            <div key={child.id} className="contents">
              <Panel defaultSize={100 / node.children!.length} minSize={10}>
                {renderLayout(child)}
              </Panel>
              {index < node.children!.length - 1 && (
                <PanelResizeHandle className={node.direction === "horizontal" ? "w-[1px]" : "h-[1px]"} />
              )}
            </div>
          ))}
        </PanelGroup>
      );
    }

    return <div />;
  };

  // Expose addView function
  (window as any).canvasAddView = addView;

  return <div className="h-full">{renderLayout(layout)}</div>;
};

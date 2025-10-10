import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { FolderOpen, Plus, Calendar, Layout } from "lucide-react";

// Mock saved workspaces
const mockWorkspaces = [
  { id: 1, name: "Construction Workspace", lastModified: "2025-01-20", projectCount: 3 },
  { id: 2, name: "Development Workspace", lastModified: "2025-01-18", projectCount: 5 },
];

// Mock existing projects (normally would come from state management or backend)
const mockProjects = [
  { id: 1, name: "Building Construction Project", lastModified: "2025-01-15", views: ["Gantt", "Resource", "Database"] },
  { id: 2, name: "Software Development Sprint", lastModified: "2025-01-10", views: ["Gantt", "Config"] },
];

export default function ProjectSelectionPage() {
  const navigate = useNavigate();
  const [workspaces] = useState(mockWorkspaces);
  const [projects] = useState(mockProjects);

  return (
    <div className="min-h-screen bg-background p-8">
      <div className="max-w-6xl mx-auto space-y-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Projects</h1>
            <p className="text-muted-foreground">Select a project or create a new one</p>
          </div>
          <Button onClick={() => navigate("/project/new")}>
            <Plus className="mr-2 h-4 w-4" />
            New Project
          </Button>
        </div>

        {/* Saved Workspaces Section */}
        <div className="space-y-4">
          <h2 className="text-xl font-semibold">Saved Workspaces</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {workspaces.map((workspace) => (
              <Card
                key={workspace.id}
                className="cursor-pointer hover:bg-accent/10 transition-colors"
                onClick={() => navigate("/workspace")}
              >
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <Layout className="h-8 w-8 text-primary" />
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                  </div>
                  <CardTitle className="text-lg">{workspace.name}</CardTitle>
                  <CardDescription>Last modified: {workspace.lastModified}</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    {workspace.projectCount} {workspace.projectCount === 1 ? 'project' : 'projects'}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Projects Section */}
        <div className="space-y-4">
          <h2 className="text-xl font-semibold">Projects</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {projects.map((project) => (
            <Card
              key={project.id}
              className="cursor-pointer hover:bg-accent/10 transition-colors"
              onClick={() => navigate("/workspace")}
            >
              <CardHeader>
                <div className="flex items-start justify-between">
                  <FolderOpen className="h-8 w-8 text-primary" />
                  <Calendar className="h-4 w-4 text-muted-foreground" />
                </div>
                <CardTitle className="text-lg">{project.name}</CardTitle>
                <CardDescription>Last modified: {project.lastModified}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {project.views.map((view) => (
                    <span
                      key={view}
                      className="text-xs px-2 py-1 bg-secondary rounded-md"
                    >
                      {view}
                    </span>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
          </div>
        </div>
      </div>
    </div>
  );
}

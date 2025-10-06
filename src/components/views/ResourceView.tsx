import { UserCheck, UserX, Clock } from "lucide-react";
import { Progress } from "@/components/ui/progress";

interface ResourceViewProps {
  projectName: string;
}

export const ResourceView = ({ projectName }: ResourceViewProps) => {
  const resources = [
    { name: "Alice Johnson", role: "Senior Developer", availability: 85, status: "available" },
    { name: "Bob Smith", role: "UI/UX Designer", availability: 60, status: "available" },
    { name: "Carol White", role: "Project Manager", availability: 40, status: "available" },
    { name: "David Brown", role: "QA Engineer", availability: 20, status: "busy" },
    { name: "Eve Davis", role: "DevOps Engineer", availability: 90, status: "available" },
  ];

  return (
    <div className="h-full bg-[hsl(var(--editor-background))] p-6 overflow-auto">
      <div className="mb-6">
        <h2 className="text-xl font-semibold text-foreground mb-2">
          {projectName} - Resource Availability
        </h2>
        <p className="text-sm text-muted-foreground">Team member capacity and allocation</p>
      </div>

      <div className="space-y-3">
        {resources.map((resource, index) => (
          <div
            key={index}
            className="bg-card border border-border rounded-lg p-4 hover:border-primary/50 transition-colors"
          >
            <div className="flex items-start justify-between mb-3">
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-semibold text-foreground">{resource.name}</h3>
                  {resource.status === "available" ? (
                    <UserCheck className="h-4 w-4 text-primary" />
                  ) : (
                    <UserX className="h-4 w-4 text-destructive" />
                  )}
                </div>
                <p className="text-sm text-muted-foreground">{resource.role}</p>
              </div>
              <div className="text-right">
                <p className="text-2xl font-bold text-foreground">{resource.availability}%</p>
                <p className="text-xs text-muted-foreground">Available</p>
              </div>
            </div>
            <Progress value={resource.availability} className="h-2" />
          </div>
        ))}
      </div>

      <div className="mt-8 grid grid-cols-3 gap-4">
        <div className="bg-card border border-border rounded-lg p-4">
          <div className="flex items-center gap-2 mb-2">
            <UserCheck className="h-4 w-4 text-primary" />
            <span className="text-xs font-semibold uppercase text-muted-foreground">Available</span>
          </div>
          <p className="text-2xl font-bold text-foreground">4</p>
        </div>
        <div className="bg-card border border-border rounded-lg p-4">
          <div className="flex items-center gap-2 mb-2">
            <UserX className="h-4 w-4 text-destructive" />
            <span className="text-xs font-semibold uppercase text-muted-foreground">Busy</span>
          </div>
          <p className="text-2xl font-bold text-foreground">1</p>
        </div>
        <div className="bg-card border border-border rounded-lg p-4">
          <div className="flex items-center gap-2 mb-2">
            <Clock className="h-4 w-4 text-accent" />
            <span className="text-xs font-semibold uppercase text-muted-foreground">Avg Capacity</span>
          </div>
          <p className="text-2xl font-bold text-foreground">63%</p>
        </div>
      </div>
    </div>
  );
};

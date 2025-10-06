import { Calendar, Clock, Users } from "lucide-react";

interface GanttViewProps {
  projectName: string;
}

export const GanttView = ({ projectName }: GanttViewProps) => {
  const tasks = [
    { name: "Planning Phase", start: 0, duration: 20, team: "Strategy" },
    { name: "Design System", start: 15, duration: 25, team: "Design" },
    { name: "Backend Development", start: 30, duration: 40, team: "Engineering" },
    { name: "Frontend Development", start: 35, duration: 35, team: "Engineering" },
    { name: "Testing & QA", start: 60, duration: 20, team: "QA" },
    { name: "Deployment", start: 75, duration: 10, team: "DevOps" },
  ];

  return (
    <div className="h-full bg-[hsl(var(--editor-background))] p-6 overflow-auto">
      <div className="mb-6">
        <h2 className="text-xl font-semibold text-foreground mb-2">
          {projectName} - Gantt Chart
        </h2>
        <p className="text-sm text-muted-foreground">Project timeline and task dependencies</p>
      </div>

      <div className="space-y-1">
        {tasks.map((task, index) => (
          <div key={index} className="group">
            <div className="flex items-center gap-4 mb-1">
              <div className="w-48 text-sm text-foreground/90">{task.name}</div>
              <div className="flex-1 h-8 bg-muted/30 rounded relative">
                <div
                  className="absolute h-full bg-primary/70 rounded flex items-center px-2 group-hover:bg-primary/90 transition-colors"
                  style={{
                    left: `${task.start}%`,
                    width: `${task.duration}%`,
                  }}
                >
                  <span className="text-xs text-primary-foreground font-medium">
                    {task.team}
                  </span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 grid grid-cols-3 gap-4">
        <div className="bg-card border border-border rounded-lg p-4">
          <div className="flex items-center gap-2 mb-2">
            <Calendar className="h-4 w-4 text-primary" />
            <span className="text-xs font-semibold uppercase text-muted-foreground">Duration</span>
          </div>
          <p className="text-2xl font-bold text-foreground">85 days</p>
        </div>
        <div className="bg-card border border-border rounded-lg p-4">
          <div className="flex items-center gap-2 mb-2">
            <Clock className="h-4 w-4 text-accent" />
            <span className="text-xs font-semibold uppercase text-muted-foreground">Progress</span>
          </div>
          <p className="text-2xl font-bold text-foreground">42%</p>
        </div>
        <div className="bg-card border border-border rounded-lg p-4">
          <div className="flex items-center gap-2 mb-2">
            <Users className="h-4 w-4 text-primary" />
            <span className="text-xs font-semibold uppercase text-muted-foreground">Teams</span>
          </div>
          <p className="text-2xl font-bold text-foreground">5</p>
        </div>
      </div>
    </div>
  );
};

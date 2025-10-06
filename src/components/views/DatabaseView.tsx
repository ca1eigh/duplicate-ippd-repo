import { Database, Table, Key, Calendar } from "lucide-react";
import {
  Table as UITable,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

interface DatabaseViewProps {
  projectName: string;
}

export const DatabaseView = ({ projectName }: DatabaseViewProps) => {
  const tables = [
    { name: "users", records: 1247, size: "2.4 MB", lastModified: "2 hours ago" },
    { name: "projects", records: 89, size: "456 KB", lastModified: "5 hours ago" },
    { name: "tasks", records: 3456, size: "8.2 MB", lastModified: "1 hour ago" },
    { name: "resources", records: 234, size: "890 KB", lastModified: "3 hours ago" },
  ];

  const sampleData = [
    { id: "1", name: "Alpha Task", status: "In Progress", priority: "High", assignee: "Alice" },
    { id: "2", name: "Beta Feature", status: "Completed", priority: "Medium", assignee: "Bob" },
    { id: "3", name: "Gamma Update", status: "Pending", priority: "Low", assignee: "Carol" },
    { id: "4", name: "Delta Fix", status: "In Progress", priority: "High", assignee: "David" },
  ];

  return (
    <div className="h-full bg-[hsl(var(--editor-background))] p-6 overflow-auto">
      <div className="mb-6">
        <h2 className="text-xl font-semibold text-foreground mb-2">
          {projectName} - Database View
        </h2>
        <p className="text-sm text-muted-foreground">Database tables and records</p>
      </div>

      {/* Database Tables Overview */}
      <div className="mb-8">
        <h3 className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
          <Database className="h-4 w-4 text-primary" />
          Tables
        </h3>
        <div className="grid grid-cols-2 gap-3">
          {tables.map((table, index) => (
            <div
              key={index}
              className="bg-card border border-border rounded-lg p-4 hover:border-primary/50 transition-colors"
            >
              <div className="flex items-start justify-between mb-2">
                <div className="flex items-center gap-2">
                  <Table className="h-4 w-4 text-primary" />
                  <span className="font-mono font-semibold text-foreground">{table.name}</span>
                </div>
                <span className="text-xs text-muted-foreground">{table.size}</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">{table.records} records</span>
                <span className="text-muted-foreground text-xs">{table.lastModified}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Sample Data Table */}
      <div>
        <h3 className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
          <Key className="h-4 w-4 text-accent" />
          Sample Data: tasks table
        </h3>
        <div className="bg-card border border-border rounded-lg overflow-hidden">
          <UITable>
            <TableHeader>
              <TableRow>
                <TableHead className="text-foreground">ID</TableHead>
                <TableHead className="text-foreground">Name</TableHead>
                <TableHead className="text-foreground">Status</TableHead>
                <TableHead className="text-foreground">Priority</TableHead>
                <TableHead className="text-foreground">Assignee</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {sampleData.map((row) => (
                <TableRow key={row.id}>
                  <TableCell className="font-mono text-muted-foreground">{row.id}</TableCell>
                  <TableCell className="text-foreground">{row.name}</TableCell>
                  <TableCell>
                    <span
                      className={`inline-flex px-2 py-1 rounded text-xs font-medium ${
                        row.status === "Completed"
                          ? "bg-primary/20 text-primary"
                          : row.status === "In Progress"
                          ? "bg-accent/20 text-accent"
                          : "bg-muted text-muted-foreground"
                      }`}
                    >
                      {row.status}
                    </span>
                  </TableCell>
                  <TableCell>
                    <span
                      className={`inline-flex px-2 py-1 rounded text-xs font-medium ${
                        row.priority === "High"
                          ? "bg-destructive/20 text-destructive"
                          : row.priority === "Medium"
                          ? "bg-accent/20 text-accent"
                          : "bg-muted text-muted-foreground"
                      }`}
                    >
                      {row.priority}
                    </span>
                  </TableCell>
                  <TableCell className="text-foreground">{row.assignee}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </UITable>
        </div>
      </div>

      {/* Stats */}
      <div className="mt-6 grid grid-cols-3 gap-4">
        <div className="bg-card border border-border rounded-lg p-4">
          <div className="flex items-center gap-2 mb-2">
            <Database className="h-4 w-4 text-primary" />
            <span className="text-xs font-semibold uppercase text-muted-foreground">Total Size</span>
          </div>
          <p className="text-2xl font-bold text-foreground">11.9 MB</p>
        </div>
        <div className="bg-card border border-border rounded-lg p-4">
          <div className="flex items-center gap-2 mb-2">
            <Table className="h-4 w-4 text-accent" />
            <span className="text-xs font-semibold uppercase text-muted-foreground">Tables</span>
          </div>
          <p className="text-2xl font-bold text-foreground">4</p>
        </div>
        <div className="bg-card border border-border rounded-lg p-4">
          <div className="flex items-center gap-2 mb-2">
            <Calendar className="h-4 w-4 text-primary" />
            <span className="text-xs font-semibold uppercase text-muted-foreground">Last Backup</span>
          </div>
          <p className="text-sm font-bold text-foreground">Today</p>
        </div>
      </div>
    </div>
  );
};

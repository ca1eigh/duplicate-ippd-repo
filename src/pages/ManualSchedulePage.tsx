import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Plus, Trash2, ArrowLeft } from "lucide-react";

interface Task {
  id: number;
  name: string;
  duration: string;
  startDate: string;
  endDate: string;
  assignee: string;
}

export default function ManualSchedulePage() {
  const navigate = useNavigate();
  const [tasks, setTasks] = useState<Task[]>([
    { id: 1, name: "", duration: "", startDate: "", endDate: "", assignee: "" },
  ]);

  const addTask = () => {
    setTasks([
      ...tasks,
      { id: tasks.length + 1, name: "", duration: "", startDate: "", endDate: "", assignee: "" },
    ]);
  };

  const removeTask = (id: number) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  const updateTask = (id: number, field: keyof Task, value: string) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, [field]: value } : task
      )
    );
  };

  const handleFinish = () => {
    navigate("/configuration");
  };

  return (
    <div className="min-h-screen bg-background p-8">
      <div className="max-w-7xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <Button
              variant="ghost"
              onClick={() => navigate("/project/new")}
              className="mb-4"
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back
            </Button>
            <h1 className="text-3xl font-bold">Create Schedule Manually</h1>
            <p className="text-muted-foreground">Add tasks to your project schedule</p>
          </div>
          <div className="space-x-2">
            <Button variant="outline" onClick={addTask}>
              <Plus className="mr-2 h-4 w-4" />
              Add Task
            </Button>
            <Button onClick={handleFinish}>
              Finish and Configure
            </Button>
          </div>
        </div>

        <div className="border rounded-lg overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[40px]">#</TableHead>
                <TableHead>Task Name</TableHead>
                <TableHead>Duration (days)</TableHead>
                <TableHead>Start Date</TableHead>
                <TableHead>End Date</TableHead>
                <TableHead>Assignee</TableHead>
                <TableHead className="w-[80px]">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {tasks.map((task, index) => (
                <TableRow key={task.id}>
                  <TableCell className="font-medium">{index + 1}</TableCell>
                  <TableCell>
                    <Input
                      value={task.name}
                      onChange={(e) => updateTask(task.id, "name", e.target.value)}
                      placeholder="Enter task name"
                      className="w-full"
                    />
                  </TableCell>
                  <TableCell>
                    <Input
                      type="number"
                      value={task.duration}
                      onChange={(e) => updateTask(task.id, "duration", e.target.value)}
                      placeholder="0"
                      className="w-full"
                    />
                  </TableCell>
                  <TableCell>
                    <Input
                      type="date"
                      value={task.startDate}
                      onChange={(e) => updateTask(task.id, "startDate", e.target.value)}
                      className="w-full"
                    />
                  </TableCell>
                  <TableCell>
                    <Input
                      type="date"
                      value={task.endDate}
                      onChange={(e) => updateTask(task.id, "endDate", e.target.value)}
                      className="w-full"
                    />
                  </TableCell>
                  <TableCell>
                    <Input
                      value={task.assignee}
                      onChange={(e) => updateTask(task.id, "assignee", e.target.value)}
                      placeholder="Assignee"
                      className="w-full"
                    />
                  </TableCell>
                  <TableCell>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => removeTask(task.id)}
                      disabled={tasks.length === 1}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>
    </div>
  );
}

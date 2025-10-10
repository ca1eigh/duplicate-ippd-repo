import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { FileText, Upload, PenTool, ArrowLeft } from "lucide-react";

export default function NewProjectPage() {
  const navigate = useNavigate();

  const options = [
    {
      icon: FileText,
      title: "Use Template",
      description: "Start with a predefined project template",
      action: () => navigate("/configuration"),
      variant: "default" as const,
    },
    {
      icon: Upload,
      title: "Import Schedule",
      description: "Import from CSV, XLSX, or BOM file",
      action: () => navigate("/project/import"),
      variant: "secondary" as const,
    },
    {
      icon: PenTool,
      title: "Create Manually",
      description: "Build your schedule from scratch",
      action: () => navigate("/project/manual"),
      variant: "secondary" as const,
    },
  ];

  return (
    <div className="min-h-screen bg-background p-8">
      <div className="max-w-4xl mx-auto space-y-6">
        <Button
          variant="ghost"
          onClick={() => navigate("/projects")}
          className="mb-4"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Projects
        </Button>

        <div>
          <h1 className="text-3xl font-bold">Create New Project</h1>
          <p className="text-muted-foreground">Choose how you want to create your project</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {options.map((option) => (
            <Card
              key={option.title}
              className="cursor-pointer hover:bg-accent/10 transition-colors"
              onClick={option.action}
            >
              <CardHeader className="text-center">
                <div className="flex justify-center mb-4">
                  <div className="p-4 bg-primary/10 rounded-lg">
                    <option.icon className="h-8 w-8 text-primary" />
                  </div>
                </div>
                <CardTitle>{option.title}</CardTitle>
                <CardDescription>{option.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <Button
                  variant={option.variant}
                  className="w-full"
                  onClick={(e) => {
                    e.stopPropagation();
                    option.action();
                  }}
                >
                  Select
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}

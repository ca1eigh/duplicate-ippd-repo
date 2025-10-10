import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ArrowLeft, Play } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function ConfigurationPage() {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [projectName, setProjectName] = useState("");
  const [workingHours, setWorkingHours] = useState("8");
  const [defaultTaskLength, setDefaultTaskLength] = useState("5");
  const [template, setTemplate] = useState("");

  const handleRunScheduler = () => {
    if (!projectName) {
      toast({
        title: "Missing project name",
        description: "Please enter a project name",
        variant: "destructive",
      });
      return;
    }

    toast({
      title: "Running scheduler",
      description: "Analyzing and optimizing your schedule...",
    });

    // Simulate scheduler running
    setTimeout(() => {
      toast({
        title: "Schedule optimized",
        description: "Your project has been created successfully",
      });
      navigate("/workspace");
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-background p-8">
      <div className="max-w-4xl mx-auto space-y-6">
        <Button
          variant="ghost"
          onClick={() => navigate(-1)}
          className="mb-4"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back
        </Button>

        <div>
          <h1 className="text-3xl font-bold">Project Configuration</h1>
          <p className="text-muted-foreground">Configure your project settings before running the scheduler</p>
        </div>

        <Tabs defaultValue="general" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="general">General</TabsTrigger>
            <TabsTrigger value="templates">Templates</TabsTrigger>
            <TabsTrigger value="defaults">Defaults</TabsTrigger>
          </TabsList>

          <TabsContent value="general" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>General Settings</CardTitle>
                <CardDescription>Basic project information and settings</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="projectName">Project Name</Label>
                  <Input
                    id="projectName"
                    value={projectName}
                    onChange={(e) => setProjectName(e.target.value)}
                    placeholder="Enter project name"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="workingHours">Working Hours per Day</Label>
                  <Input
                    id="workingHours"
                    type="number"
                    value={workingHours}
                    onChange={(e) => setWorkingHours(e.target.value)}
                    placeholder="8"
                  />
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="templates" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Project Templates</CardTitle>
                <CardDescription>Apply predefined templates to your project</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="template">Select Template</Label>
                  <Select value={template} onValueChange={setTemplate}>
                    <SelectTrigger id="template">
                      <SelectValue placeholder="Choose a template" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="construction">Construction Project</SelectItem>
                      <SelectItem value="software">Software Development</SelectItem>
                      <SelectItem value="event">Event Planning</SelectItem>
                      <SelectItem value="custom">Custom</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="defaults" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Default Constants</CardTitle>
                <CardDescription>Set default values for task parameters</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="defaultTaskLength">Default Task Length (days)</Label>
                  <Input
                    id="defaultTaskLength"
                    type="number"
                    value={defaultTaskLength}
                    onChange={(e) => setDefaultTaskLength(e.target.value)}
                    placeholder="5"
                  />
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        <Card>
          <CardContent className="pt-6">
            <Button onClick={handleRunScheduler} className="w-full" size="lg">
              <Play className="mr-2 h-5 w-5" />
              Run Scheduler Algorithm
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

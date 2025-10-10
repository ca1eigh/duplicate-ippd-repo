import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Upload, ArrowLeft, FileSpreadsheet } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function ImportSchedulePage() {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [fileType, setFileType] = useState<string>("");
  const [file, setFile] = useState<File | null>(null);

  const handleImport = () => {
    if (!file || !fileType) {
      toast({
        title: "Missing information",
        description: "Please select a file type and upload a file",
        variant: "destructive",
      });
      return;
    }

    toast({
      title: "File imported",
      description: `Successfully imported ${file.name}`,
    });

    setTimeout(() => {
      navigate("/configuration");
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-background p-8">
      <div className="max-w-3xl mx-auto space-y-6">
        <Button
          variant="ghost"
          onClick={() => navigate("/project/new")}
          className="mb-4"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back
        </Button>

        <div>
          <h1 className="text-3xl font-bold">Import Schedule</h1>
          <p className="text-muted-foreground">Upload your existing schedule file</p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Import Options</CardTitle>
            <CardDescription>Select the file type and upload your schedule</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="fileType">File Type</Label>
              <Select value={fileType} onValueChange={setFileType}>
                <SelectTrigger id="fileType">
                  <SelectValue placeholder="Select file type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="csv">CSV (.csv)</SelectItem>
                  <SelectItem value="xlsx">Excel (.xlsx)</SelectItem>
                  <SelectItem value="bom">Standard BOM</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="file">Upload File</Label>
              <div className="border-2 border-dashed border-border rounded-lg p-8 text-center hover:border-primary transition-colors cursor-pointer">
                <Input
                  id="file"
                  type="file"
                  className="hidden"
                  onChange={(e) => setFile(e.target.files?.[0] || null)}
                  accept=".csv,.xlsx,.xls"
                />
                <label htmlFor="file" className="cursor-pointer">
                  {file ? (
                    <div className="space-y-2">
                      <FileSpreadsheet className="h-12 w-12 mx-auto text-primary" />
                      <p className="text-sm font-medium">{file.name}</p>
                      <p className="text-xs text-muted-foreground">
                        {(file.size / 1024).toFixed(2)} KB
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-2">
                      <Upload className="h-12 w-12 mx-auto text-muted-foreground" />
                      <p className="text-sm text-muted-foreground">
                        Click to upload or drag and drop
                      </p>
                      <p className="text-xs text-muted-foreground">
                        CSV, XLSX, or BOM files
                      </p>
                    </div>
                  )}
                </label>
              </div>
            </div>

            <Button onClick={handleImport} className="w-full">
              Import and Continue to Configuration
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

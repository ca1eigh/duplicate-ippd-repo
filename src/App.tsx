import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import ProjectSelectionPage from "./pages/ProjectSelectionPage";
import NewProjectPage from "./pages/NewProjectPage";
import ImportSchedulePage from "./pages/ImportSchedulePage";
import ManualSchedulePage from "./pages/ManualSchedulePage";
import ConfigurationPage from "./pages/ConfigurationPage";
import WorkspacePage from "./pages/WorkspacePage";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Navigate to="/login" replace />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/projects" element={<ProjectSelectionPage />} />
          <Route path="/project/new" element={<NewProjectPage />} />
          <Route path="/project/import" element={<ImportSchedulePage />} />
          <Route path="/project/manual" element={<ManualSchedulePage />} />
          <Route path="/configuration" element={<ConfigurationPage />} />
          <Route path="/workspace" element={<WorkspacePage />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;

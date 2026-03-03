import { createBrowserRouter } from "react-router-dom";
import { AuthLayout } from "@/layout/AuthLayout";
import { AppLayout } from "@/layout/AppLayout";
import { Login } from "@/pages/auth/Login";
import { AuthCallback } from "@/pages/auth/AuthCallback";
import { Dashboard } from "@/pages/dashboard/Dashboard";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import { SettingsRoot } from "@/pages/settings/SettingsRoot";
import { UsersSettings } from "@/pages/settings/Users";
import { KnowledgeGovernance } from "@/pages/settings/KnowledgeGovernance";
import { CostsDashboard } from "@/pages/dashboard/CostsDashboard";
import { ProjectList } from "@/pages/projects/ProjectList";
import { ProjectDetails } from "@/pages/projects/ProjectDetails";
import { RfpEditor } from "@/pages/projects/rfp/RfpEditor";

export const router = createBrowserRouter([
  {
    element: <AuthLayout />,
    children: [
      { path: "/login", element: <Login /> },
      { path: "/auth/callback", element: <AuthCallback /> },
    ],
  },
  {
    element: <AppLayout />,
    children: [
      {
        element: <ProtectedRoute />,
        children: [
          { path: "/", element: <Dashboard /> },
          { path: "/settings", element: <SettingsRoot /> },
          { path: "/settings/:tab", element: <SettingsRoot /> },
          { path: "/settings/users", element: <UsersSettings /> },
          { path: "/settings/knowledge", element: <KnowledgeGovernance /> },
          { path: "/settings/audit", element: <div>Audit Logs (Coming Soon)</div> },
          { path: "/costs", element: <CostsDashboard /> },
          { path: "/projects", element: <ProjectList /> },
          { path: "/projects/:id", element: <ProjectDetails /> },
          { path: "/projects/:projectId/rfps/:id", element: <RfpEditor /> },
        ],
      },
    ],
  },
]);

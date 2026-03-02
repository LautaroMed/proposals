import { createBrowserRouter } from "react-router-dom";
import { AuthLayout } from "@/layout/AuthLayout";
import { AppLayout } from "@/layout/AppLayout";
import { Login } from "@/pages/auth/Login";
import { AuthCallback } from "@/pages/auth/AuthCallback";
import { Dashboard } from "@/pages/dashboard/Dashboard";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import { UsersSettings } from "@/pages/settings/Users";
import { SSOSettings } from "@/pages/settings/SSO";
import { SecuritySettings } from "@/pages/settings/Security";
import { KnowledgeGovernance } from "@/pages/settings/KnowledgeGovernance";
import { ProjectList } from "@/pages/projects/ProjectList";
import { ProjectDetails } from "@/pages/projects/ProjectDetails";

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
          { path: "/settings", element: <div>General Settings (Coming Soon)</div> },
          { path: "/settings/users", element: <UsersSettings /> },
          { path: "/settings/sso", element: <SSOSettings /> },
          { path: "/settings/security", element: <SecuritySettings /> },
          { path: "/settings/knowledge", element: <KnowledgeGovernance /> },
          { path: "/settings/audit", element: <div>Audit Logs (Coming Soon)</div> },
          { path: "/projects", element: <ProjectList /> },
          { path: "/projects/:id", element: <ProjectDetails /> },
        ],
      },
    ],
  },
]);

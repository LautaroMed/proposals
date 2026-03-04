import { Outlet } from "react-router-dom";
import { DoubleNavbar } from "@/components/DoubleNavbar";
import { GlobalBreadcrumbs } from "@/components/GlobalBreadcrumbs";

export function AppLayout() {
  return (
    <div style={{ display: "flex", height: "100vh" }}>
      <DoubleNavbar />
      <main style={{ flex: 1, padding: 20, overflowY: "auto" }}>
        <GlobalBreadcrumbs />
        <Outlet />
      </main>
    </div>
  );
}

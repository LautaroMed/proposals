import { Outlet } from "react-router-dom";
import { DoubleNavbar } from "@/components/DoubleNavbar";

export function AppLayout() {
  return (
    <div style={{ display: "flex", height: "100vh" }}>
      <DoubleNavbar />
      <main style={{ flex: 1, padding: 20, overflowY: "auto" }}>
        <Outlet />
      </main>
    </div>
  );
}

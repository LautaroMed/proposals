import { Outlet } from "react-router-dom";

export function AuthLayout() {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        minHeight: "100vh",
        padding: 20,
      }}
    >
      <Outlet />
    </div>
  );
}

import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuthStore } from "@/stores/auth.store";

export function AuthCallback() {
  const navigate = useNavigate();
  const setUser = useAuthStore((state) => state.setUser);

  useEffect(() => {
    // Here you would parse JWT / session from backend
    // For demo, we just set a fake user
    setUser({ id: "1", email: "demo@example.com", name: "Demo User", role: "company_admin" });
    navigate("/", { replace: true });
  }, [setUser, navigate]);

  return <div>Loading authentication...</div>;
}

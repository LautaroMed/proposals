import { Breadcrumbs, Anchor } from "@mantine/core";
import { useLocation, Link } from "react-router-dom";

export function GlobalBreadcrumbs() {
  const location = useLocation();
  const paths = location.pathname.split("/").filter(Boolean);

  if (paths.length === 0) return null;

  const validPaths = paths.map((path, index) => ({
    segment: path,
    href: "/" + paths.slice(0, index + 1).join("/"),
  }));

  const labelOverrides: Record<string, string> = {
    users: "Users & Roles",
    knowledge: "Knowledge Base",
    audit: "Audit Logs",
    rfps: "RFPs",
  };

  const items = validPaths.map(({ segment, href }, index) => {
    const label = labelOverrides[segment] || segment.charAt(0).toUpperCase() + segment.slice(1);
    return (
      <Anchor component={Link} to={href} key={index} size="sm">
        {label}
      </Anchor>
    );
  });

  return (
    <Breadcrumbs mb="md" mt="xs">
      {!paths.includes("projects") && (
        <Anchor component={Link} to="/" size="sm">
          Home
        </Anchor>
      )}
      {items}
    </Breadcrumbs>
  );
}

import {
  IconCalendarStats,
  IconDeviceDesktopAnalytics,
  IconHome2,
  IconUser,
  IconFolder,
} from "@tabler/icons-react";
import { Title, Tooltip, UnstyledButton } from "@mantine/core";
import { MantineLogo } from "@mantinex/mantine-logo";
import { useLocation, useNavigate, matchPath } from "react-router-dom";
import classes from "./DoubleNavbar.module.css";

const mainLinksConfig = [
  { icon: IconHome2, label: "Home", basePath: "/" },
  { icon: IconFolder, label: "Projects", basePath: "/projects" },
  { icon: IconDeviceDesktopAnalytics, label: "Analytics", basePath: "/analytics" },
  { icon: IconCalendarStats, label: "Releases", basePath: "/releases" },
  { icon: IconUser, label: "Account", basePath: "/account" },
];

const subLinksConfig: Record<string, { label: string; path: string }[]> = {
  Home: [
    { label: "Overview", path: "/" },
    { label: "Costs", path: "/costs" },
    { label: "Users & Roles", path: "/users" },
    { label: "Knowledge Base", path: "/knowledge" },
    { label: "Audit Logs", path: "/audit" },
    { label: "Settings", path: "/settings" },
  ],
  Projects: [
    { label: "All Projects", path: "/projects" },
    { label: "My Projects", path: "/projects?filter=mine" },
  ],
};

export function DoubleNavbar() {
  const navigate = useNavigate();
  const location = useLocation();

  const determineActiveMainLink = (pathname: string) => {
    if (pathname.startsWith("/projects"))
      return mainLinksConfig.find((l) => l.label === "Projects");
    if (pathname.startsWith("/analytics"))
      return mainLinksConfig.find((l) => l.label === "Analytics");
    if (pathname.startsWith("/releases"))
      return mainLinksConfig.find((l) => l.label === "Releases");
    if (pathname.startsWith("/account")) return mainLinksConfig.find((l) => l.label === "Account");
    return mainLinksConfig.find((l) => l.label === "Home");
  };

  const activeMainLink = determineActiveMainLink(location.pathname);

  const mainLinks = mainLinksConfig.map((link) => (
    <Tooltip
      label={link.label}
      position="right"
      withArrow
      transitionProps={{ duration: 0 }}
      key={link.label}
    >
      <UnstyledButton
        onClick={() => navigate(link.basePath)}
        className={classes.mainLink}
        data-active={activeMainLink?.label === link.label || undefined}
        aria-label={link.label}
      >
        <link.icon size={22} stroke={1.5} />
      </UnstyledButton>
    </Tooltip>
  ));

  const rfpMatch = matchPath("/projects/:projectId/rfps/:rfpId", location.pathname);
  const projectMatch = matchPath("/projects/:projectId", location.pathname);

  let activeSubLinks = activeMainLink ? subLinksConfig[activeMainLink.label] || [] : [];
  let sidebarTitle = activeMainLink?.label || "Menu";

  if (activeMainLink?.label === "Projects") {
    if (rfpMatch) {
      sidebarTitle = "RFP Actions";
      activeSubLinks = [
        { label: "Edit RFP", path: `${location.pathname}?mode=edit` },
        { label: "Preview RFP", path: `${location.pathname}?mode=preview` },
        { label: "Manage RFP", path: `${location.pathname}?mode=manage` },
        { label: "Export RFP", path: `${location.pathname}?mode=export` },
      ];
    } else if (projectMatch && projectMatch.params.projectId !== "new") {
      sidebarTitle = "Project Menu";
      activeSubLinks = [
        { label: "Overview", path: `${location.pathname}?tab=overview` },
        { label: "RFPs", path: `${location.pathname}?tab=rfps` },
        { label: "Project Team", path: `${location.pathname}?tab=team` },
      ];
    }
  }

  const links = activeSubLinks.map((link) => {
    // Determine if active by checking both pathname and search (for mode)
    const isActive =
      location.pathname + location.search === link.path ||
      (link.path === "/settings" && location.pathname === "/settings") ||
      (location.pathname === link.path && !link.path.includes("?") && !location.search) ||
      (location.pathname === link.path &&
        location.search === "" &&
        link.path.includes("?tab=overview"));

    return (
      <a
        className={classes.link}
        data-active={isActive ? true : undefined}
        href={link.path}
        onClick={(event) => {
          event.preventDefault();
          navigate(link.path);
        }}
        key={link.label}
      >
        {link.label}
      </a>
    );
  });

  return (
    <nav className={classes.navbar}>
      <div className={classes.wrapper}>
        <div className={classes.aside}>
          <div className={classes.logo}>
            <MantineLogo type="mark" size={30} />
          </div>
          {mainLinks}
        </div>
        <div className={classes.main}>
          <Title order={4} className={classes.title}>
            {sidebarTitle}
          </Title>
          {links}
        </div>
      </div>
    </nav>
  );
}

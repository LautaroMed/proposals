import {
  IconCalendarStats,
  IconDeviceDesktopAnalytics,
  IconGauge,
  IconHome2,
  IconSettings,
  IconUser,
  IconFolder,
} from "@tabler/icons-react";
import { Title, Tooltip, UnstyledButton } from "@mantine/core";
import { MantineLogo } from "@mantinex/mantine-logo";
import { useLocation, useNavigate } from "react-router-dom";
import classes from "./DoubleNavbar.module.css";

const mainLinksConfig = [
  { icon: IconHome2, label: "Home", basePath: "/home" },
  { icon: IconGauge, label: "Dashboard", basePath: "/" },
  { icon: IconFolder, label: "Projects", basePath: "/projects" },
  { icon: IconDeviceDesktopAnalytics, label: "Analytics", basePath: "/analytics" },
  { icon: IconCalendarStats, label: "Releases", basePath: "/releases" },
  { icon: IconUser, label: "Account", basePath: "/account" },
  { icon: IconSettings, label: "Settings", basePath: "/settings" },
];

const subLinksConfig: Record<string, { label: string; path: string }[]> = {
  Settings: [
    { label: "General", path: "/settings" },
    { label: "Users & Roles", path: "/settings/users" },
    { label: "Single Sign-On", path: "/settings/sso" },
    { label: "Security", path: "/settings/security" },
    { label: "Knowledge Base", path: "/settings/knowledge" },
    { label: "Audit Logs", path: "/settings/audit" },
  ],
  Dashboard: [{ label: "Overview", path: "/" }],
  Projects: [
    { label: "All Projects", path: "/projects" },
    { label: "My Projects", path: "/projects?filter=mine" },
  ],
};

export function DoubleNavbar() {
  const navigate = useNavigate();
  const location = useLocation();

  const activeMainLink =
    mainLinksConfig.find(
      (link) =>
        location.pathname.startsWith(link.basePath) &&
        (link.basePath !== "/" || location.pathname === "/"),
    ) || mainLinksConfig.find((link) => link.basePath === "/settings"); // Default to something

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

  const activeSubLinks = activeMainLink ? subLinksConfig[activeMainLink.label] || [] : [];

  const links = activeSubLinks.map((link) => (
    <a
      className={classes.link}
      data-active={location.pathname === link.path || undefined}
      href={link.path}
      onClick={(event) => {
        event.preventDefault();
        navigate(link.path);
      }}
      key={link.label}
    >
      {link.label}
    </a>
  ));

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
            {activeMainLink?.label || "Menu"}
          </Title>
          {links}
        </div>
      </div>
    </nav>
  );
}

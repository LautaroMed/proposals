import { Tabs, Title, Text, Group } from "@mantine/core";
import { useNavigate, useParams } from "react-router-dom";
import { SSOSettings } from "./SSO";
import { SecuritySettings } from "./Security";
import { IconSettings, IconKey, IconLock } from "@tabler/icons-react";

export function SettingsRoot() {
  const navigate = useNavigate();
  const { tab } = useParams();

  const activeTab = tab || "general";

  const handleTabChange = (value: string | null) => {
    if (value === "general") navigate("/settings");
    else navigate(`/settings/${value}`);
  };

  return (
    <div style={{ maxWidth: 1200, margin: "0 auto", padding: "24px 0" }}>
      <Group mb="xl">
        <div>
          <Title order={2}>Company Settings</Title>
          <Text c="dimmed">Manage your organization's configurations and integrations.</Text>
        </div>
      </Group>

      <Tabs value={activeTab} onChange={handleTabChange} variant="outline" radius="md">
        <Tabs.List mb="xl">
          <Tabs.Tab value="general" leftSection={<IconSettings size={14} />}>
            General
          </Tabs.Tab>
          <Tabs.Tab value="sso" leftSection={<IconKey size={14} />}>
            Single Sign-On
          </Tabs.Tab>
          <Tabs.Tab value="security" leftSection={<IconLock size={14} />}>
            Security
          </Tabs.Tab>
        </Tabs.List>

        <Tabs.Panel value="general">
          <Text c="dimmed">General settings configuration components will go here.</Text>
        </Tabs.Panel>
        <Tabs.Panel value="sso">
          <SSOSettings />
        </Tabs.Panel>
        <Tabs.Panel value="security">
          <SecuritySettings />
        </Tabs.Panel>
      </Tabs>
    </div>
  );
}

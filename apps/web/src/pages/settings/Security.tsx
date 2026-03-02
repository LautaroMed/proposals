import {
  Title,
  Text,
  Card,
  Group,
  Button,
  TextInput,
  Checkbox,
  Select,
  Table,
  Badge,
  ActionIcon,
  Divider,
} from "@mantine/core";
import { IconLogout, IconPlus, IconTrash } from "@tabler/icons-react";

const activeSessions = [
  {
    id: 1,
    device: "MacBook Pro - Chrome",
    ip: "192.168.1.100",
    location: "San Francisco, CA",
    current: true,
    time: "Active now",
  },
  {
    id: 2,
    device: "iPhone 14 - Safari",
    ip: "10.0.0.5",
    location: "San Francisco, CA",
    current: false,
    time: "2 hours ago",
  },
  {
    id: 3,
    device: "Windows PC - Edge",
    ip: "172.16.254.1",
    location: "New York, NY",
    current: false,
    time: "Yesterday",
  },
];

export function SecuritySettings() {
  const sessionRows = activeSessions.map((session) => (
    <Table.Tr key={session.id}>
      <Table.Td>
        <Text fz="sm" fw={500}>
          {session.device}
        </Text>
        <Text fz="xs" c="dimmed">
          {session.ip} • {session.location}
        </Text>
      </Table.Td>
      <Table.Td>
        {session.current ? (
          <Badge color="green" variant="light">
            Current Session
          </Badge>
        ) : (
          <Text fz="sm">{session.time}</Text>
        )}
      </Table.Td>
      <Table.Td>
        {!session.current && (
          <Button variant="subtle" color="red" size="xs">
            Revoke
          </Button>
        )}
      </Table.Td>
    </Table.Tr>
  ));

  return (
    <div style={{ maxWidth: 1000, margin: "0 auto" }}>
      <Group justify="space-between" mb="xs">
        <div>
          <Title order={2}>Security Settings</Title>
          <Text c="dimmed">Manage trust boundaries, active sessions, and access rules.</Text>
        </div>
      </Group>

      <Divider my="xl" />

      {/* Trust Boundary */}
      <Title order={4} mb="md">
        Domain Whitelisting
      </Title>
      <Card withBorder radius="md" mb="xl">
        <Text fz="sm" mb="md">
          Specify which email domains are trusted for your organization.
        </Text>

        <Group mb="md">
          <TextInput placeholder="acme.com" style={{ flex: 1 }} />
          <Button leftSection={<IconPlus size={16} />} variant="light">
            Add Domain
          </Button>
        </Group>

        <Table mb="lg">
          <Table.Tbody>
            <Table.Tr>
              <Table.Td>
                <Text fw={500}>acme.com</Text>
              </Table.Td>
              <Table.Td style={{ width: 50 }}>
                <ActionIcon color="red" variant="subtle">
                  <IconTrash size={16} />
                </ActionIcon>
              </Table.Td>
            </Table.Tr>
            <Table.Tr>
              <Table.Td>
                <Text fw={500}>acme-corp.io</Text>
              </Table.Td>
              <Table.Td style={{ width: 50 }}>
                <ActionIcon color="red" variant="subtle">
                  <IconTrash size={16} />
                </ActionIcon>
              </Table.Td>
            </Table.Tr>
          </Table.Tbody>
        </Table>

        <Checkbox
          label="Allow anyone with these domains to join the workspace without an invite."
          color="blue"
          size="md"
        />
      </Card>

      {/* Session Control */}
      <Title order={4} mb="md">
        Session Control
      </Title>
      <Card withBorder radius="md">
        <Group justify="space-between" align="center" mb="xl">
          <div>
            <Text fw={600}>Auto-Timeout</Text>
            <Text fz="sm" c="dimmed">
              Automatically log users out after a period of inactivity.
            </Text>
          </div>
          <Select
            data={["1 hour", "8 hours", "30 days", "Never"]}
            defaultValue="30 days"
            allowDeselect={false}
          />
        </Group>

        <Divider mb="md" />

        <Group justify="space-between" align="center" mb="sm">
          <Text fw={600}>Active Sessions</Text>
          <Button variant="outline" color="red" leftSection={<IconLogout size={16} />} size="xs">
            Logout Everywhere
          </Button>
        </Group>

        <Table verticalSpacing="sm">
          <Table.Tbody>{sessionRows}</Table.Tbody>
        </Table>
      </Card>
    </div>
  );
}

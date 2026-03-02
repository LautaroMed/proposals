import {
  Title,
  Text,
  Table,
  Badge,
  ActionIcon,
  Menu,
  Group,
  Avatar,
  Button,
  Modal,
  Tabs,
  TextInput,
  Select,
  Card,
  SimpleGrid,
  Divider,
  Alert,
} from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import {
  IconDots,
  IconKey,
  IconMailForward,
  IconBan,
  IconUserPlus,
  IconLink,
  IconUpload,
  IconAlertCircle,
  IconTrash,
} from "@tabler/icons-react";

const mockUsers = [
  {
    id: "1",
    name: "Alice CEO",
    email: "alice@acme.com",
    role: "Manager",
    status: "Active",
    online: true,
    lastActive: "Just now",
  },
  {
    id: "2",
    name: "Bob Sales",
    email: "bob@acme.com",
    role: "Collaborator",
    status: "Active",
    online: false,
    lastActive: "2 hours ago",
  },
  {
    id: "3",
    name: "Charlie VP",
    email: "charlie@acme.com",
    role: "Viewer",
    status: "Invited",
    online: false,
    lastActive: "Never",
  },
];

export function UsersSettings() {
  const [opened, { open, close }] = useDisclosure(false);

  const rows = mockUsers.map((user) => (
    <Table.Tr key={user.id}>
      <Table.Td>
        <Group gap="sm">
          <Avatar radius="xl" color="blue">
            {user.name.charAt(0)}
          </Avatar>
          <div>
            <Group gap="xs">
              <Text fz="sm" fw={500}>
                {user.name}
              </Text>
              <Badge color={user.online ? "teal" : "gray"} variant="dot" size="sm">
                {user.online ? "Online" : "Offline"}
              </Badge>
            </Group>
            <Text fz="xs" c="dimmed">
              {user.email}
            </Text>
          </div>
        </Group>
      </Table.Td>
      <Table.Td>
        <Select
          size="xs"
          data={["Manager", "Collaborator", "Viewer"]}
          defaultValue={user.role}
          variant="unstyled"
        />
      </Table.Td>
      <Table.Td>
        <Badge color={user.status === "Active" ? "blue" : "orange"} variant="light">
          {user.status}
        </Badge>
      </Table.Td>
      <Table.Td>
        <Text fz="sm">{user.lastActive}</Text>
      </Table.Td>
      <Table.Td>
        <Menu shadow="md" width={200} position="bottom-end">
          <Menu.Target>
            <ActionIcon variant="subtle" color="gray">
              <IconDots size={16} />
            </ActionIcon>
          </Menu.Target>

          <Menu.Dropdown>
            <Menu.Item leftSection={<IconKey size={14} />}>Reset Password</Menu.Item>
            <Menu.Item leftSection={<IconMailForward size={14} />}>Resend Invite</Menu.Item>
            <Menu.Divider />
            <Menu.Item color="red" leftSection={<IconBan size={14} />}>
              Suspend Access
            </Menu.Item>
          </Menu.Dropdown>
        </Menu>
      </Table.Td>
    </Table.Tr>
  ));

  return (
    <div style={{ maxWidth: 1000, margin: "0 auto" }}>
      <Group justify="space-between" mb="xs">
        <div>
          <Title order={2}>Users & Roles</Title>
          <Text c="dimmed">Manage your team, their permissions, and onboarding.</Text>
        </div>
        <Button leftSection={<IconUserPlus size={16} />} onClick={open}>
          Invite Users
        </Button>
      </Group>

      <Divider my="xl" />

      {/* Role Card View */}
      <Title order={4} mb="md">
        Role Templates
      </Title>
      <SimpleGrid cols={{ base: 1, sm: 3 }} mb="xl">
        <Card withBorder padding="md" radius="md">
          <Text fw={600} mb="xs">
            Manager
          </Text>
          <Text fz="sm" c="dimmed">
            Full access to all RFPs, content libraries, and team management features.
          </Text>
        </Card>
        <Card withBorder padding="md" radius="md">
          <Text fw={600} mb="xs">
            Collaborator / SME
          </Text>
          <Text fz="sm" c="dimmed">
            Can only view and edit RFPs they are explicitly assigned to.
          </Text>
        </Card>
        <Card withBorder padding="md" radius="md">
          <Text fw={600} mb="xs">
            Viewer
          </Text>
          <Text fz="sm" c="dimmed">
            Read-only access to all finalized documents and dashboards for executives.
          </Text>
        </Card>
      </SimpleGrid>

      {/* Team Radar */}
      <Title order={4} mb="md">
        Team Radar
      </Title>
      <Card withBorder radius="md" p={0}>
        <Table verticalSpacing="sm" horizontalSpacing="md">
          <Table.Thead>
            <Table.Tr>
              <Table.Th>User</Table.Th>
              <Table.Th>Role</Table.Th>
              <Table.Th>Status</Table.Th>
              <Table.Th>Last Active</Table.Th>
              <Table.Th />
            </Table.Tr>
          </Table.Thead>
          <Table.Tbody>{rows}</Table.Tbody>
        </Table>
      </Card>

      <Alert mt="md" variant="light" color="blue" title="Who is my Admin?">
        Your primary Company Admin is <b>Alice CEO</b> (alice@acme.com)
      </Alert>

      {/* Danger Zone */}
      <Divider my="xl" />
      <Title order={4} c="red" mb="md">
        Danger Zone
      </Title>
      <Card withBorder radius="md" style={{ borderColor: "var(--mantine-color-red-6)" }}>
        <Group justify="space-between" align="center">
          <div>
            <Text fw={600}>Delete Workspace</Text>
            <Text fz="sm" c="dimmed">
              Permanently remove this organization and all its data. This action cannot be undone.
            </Text>
          </div>
          <Button color="red" variant="outline" leftSection={<IconTrash size={16} />}>
            Delete Workspace
          </Button>
        </Group>
      </Card>

      {/* Bulk Onboarder Modal */}
      <Modal
        opened={opened}
        onClose={close}
        title={<Title order={4}>Invite New Users</Title>}
        size="lg"
      >
        <Tabs defaultValue="manual">
          <Tabs.List mb="md">
            <Tabs.Tab value="manual">Manual Entry</Tabs.Tab>
            <Tabs.Tab value="bulk" leftSection={<IconUpload size={14} />}>
              Bulk Upload
            </Tabs.Tab>
          </Tabs.List>

          <Tabs.Panel value="manual">
            <TextInput label="Email Address" placeholder="colleague@company.com" mb="md" />
            <Select
              label="Pre-assign Department"
              placeholder="e.g. Engineering, Sales"
              data={["Engineering", "Sales", "Legal", "Marketing", "Executive"]}
              mb="md"
            />
            <Select
              label="Role"
              defaultValue="Collaborator"
              data={["Manager", "Collaborator", "Viewer"]}
            />
            <Group justify="space-between" mt="xl">
              <Button variant="light" leftSection={<IconLink size={16} />}>
                Copy Magic Link
              </Button>
              <Button>Send Invite</Button>
            </Group>
          </Tabs.Panel>

          <Tabs.Panel value="bulk">
            <Alert
              icon={<IconAlertCircle size={16} />}
              title="Upload CSV"
              color="gray"
              variant="light"
            >
              Upload a .csv or .xlsx file containing columns for email, name, and department to
              quickly onboard your entire team.
            </Alert>
            <Button fullWidth variant="default" mt="md" leftSection={<IconUpload size={16} />}>
              Choose File
            </Button>
          </Tabs.Panel>
        </Tabs>
      </Modal>
    </div>
  );
}

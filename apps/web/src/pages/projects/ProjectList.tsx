import {
  Title,
  Text,
  Group,
  Button,
  Card,
  SimpleGrid,
  Table,
  Badge,
  ActionIcon,
  Menu,
  Avatar,
  ThemeIcon,
  Progress,
  Tooltip,
} from "@mantine/core";
import {
  IconPlus,
  IconDotsVertical,
  IconFolder,
  IconBriefcase,
  IconChecklist,
  IconClock,
  IconSettings,
  IconArchive,
  IconUserExclamation,
} from "@tabler/icons-react";
import { useNavigate } from "react-router-dom";

const metrics = [
  { title: "Active Projects", value: "24", icon: IconFolder, color: "blue", diff: "+3 this month" },
  {
    title: "In-Progress RFPs",
    value: "118",
    icon: IconBriefcase,
    color: "teal",
    diff: "12 due this week",
  },
  {
    title: "Win Rate (YTD)",
    value: "68%",
    icon: IconChecklist,
    color: "grape",
    diff: "+5% vs Last Year",
  },
];

const mockProjects = [
  {
    id: "1",
    name: "Acme Corp Q3 Procurement",
    client: "Acme Corp",
    owner: "Alice CEO",
    activeRFPs: 3,
    totalRFPs: 4,
    status: "Active",
    deadline: "2026-03-15",
  },
  {
    id: "2",
    name: "Globex Enterprise Security Expansion",
    client: "Globex Inc",
    owner: "Bob Engineering",
    activeRFPs: 1,
    totalRFPs: 1,
    status: "Active",
    deadline: "2026-03-10",
  },
  {
    id: "3",
    name: "Stark Industries Cloud Migration",
    client: "Stark Ind.",
    owner: "Carol Sales",
    activeRFPs: 0,
    totalRFPs: 5,
    status: "Completed",
    deadline: "2026-02-01",
  },
  {
    id: "4",
    name: "Initech Compliance Audit (On Hold)",
    client: "Initech",
    owner: "Alice CEO",
    activeRFPs: 2,
    totalRFPs: 2,
    status: "On Hold",
    deadline: "2026-04-30",
  },
];

export function ProjectList() {
  const navigate = useNavigate();

  const metricCards = metrics.map((metric) => (
    <Card key={metric.title} withBorder radius="md" padding="lg">
      <Group justify="space-between" mb="xs">
        <Text fz="sm" c="dimmed" fw={500}>
          {metric.title}
        </Text>
        <ThemeIcon color={metric.color} variant="light" size={30} radius="md">
          <metric.icon size={18} stroke={1.5} />
        </ThemeIcon>
      </Group>
      <Group align="flex-end" gap="xs">
        <Text fz="xl" fw={700}>
          {metric.value}
        </Text>
      </Group>
      <Text fz="xs" c="dimmed" mt="sm">
        {metric.diff}
      </Text>
    </Card>
  ));

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Active":
        return "teal";
      case "On Hold":
        return "orange";
      case "Completed":
        return "gray";
      default:
        return "blue";
    }
  };

  const projectRows = mockProjects.map((project) => (
    <Table.Tr
      key={project.id}
      onClick={() => navigate(`/projects/${project.id}`)}
      style={{ cursor: "pointer" }}
    >
      <Table.Td>
        <Group gap="sm">
          <Avatar size={26} radius="xl" color="blue">
            {project.client.charAt(0)}
          </Avatar>
          <div>
            <Text fz="sm" fw={500}>
              {project.name}
            </Text>
            <Text fz="xs" c="dimmed">
              {project.client}
            </Text>
          </div>
        </Group>
      </Table.Td>
      <Table.Td>
        <Group gap="xs">
          <Avatar size={20} radius="xl" color="grape">
            {project.owner.charAt(0)}
          </Avatar>
          <Text fz="sm">{project.owner}</Text>
        </Group>
      </Table.Td>
      <Table.Td>
        <Tooltip label={`${project.activeRFPs} Active / ${project.totalRFPs} Total`}>
          <div style={{ width: 120 }}>
            <Progress
              value={((project.totalRFPs - project.activeRFPs) / project.totalRFPs) * 100}
              size="sm"
              radius="xl"
              color={project.activeRFPs > 0 ? "blue" : "gray"}
            />
            <Text fz="xs" c="dimmed" mt={4} ta="right">
              {project.activeRFPs} Active RFPs
            </Text>
          </div>
        </Tooltip>
      </Table.Td>
      <Table.Td>
        <Group gap="xs">
          <IconClock size={14} style={{ color: "var(--mantine-color-dimmed)" }} />
          <Text fz="sm">{project.deadline}</Text>
        </Group>
      </Table.Td>
      <Table.Td>
        <Badge color={getStatusColor(project.status)} variant="light">
          {project.status}
        </Badge>
      </Table.Td>
      <Table.Td onClick={(e) => e.stopPropagation()}>
        <Menu shadow="md" width={200} position="bottom-end">
          <Menu.Target>
            <ActionIcon variant="subtle" color="gray">
              <IconDotsVertical size={16} />
            </ActionIcon>
          </Menu.Target>
          <Menu.Dropdown>
            <Menu.Item leftSection={<IconSettings size={14} />}>Manage Project</Menu.Item>
            <Menu.Item leftSection={<IconUserExclamation size={14} />}>Reassign Lead</Menu.Item>
            <Menu.Divider />
            <Menu.Item color="red" leftSection={<IconArchive size={14} />}>
              Archive Project
            </Menu.Item>
          </Menu.Dropdown>
        </Menu>
      </Table.Td>
    </Table.Tr>
  ));

  return (
    <div style={{ maxWidth: 1200, margin: "0 auto", padding: "24px 0" }}>
      <Group justify="space-between" mb="xl">
        <div>
          <Title order={2}>Project Portfolio</Title>
          <Text c="dimmed">Company overview of all active projects and in-flight RFPs.</Text>
        </div>
        <Button leftSection={<IconPlus size={16} />}>New Project</Button>
      </Group>

      <SimpleGrid cols={{ base: 1, sm: 3 }} mb="xl">
        {metricCards}
      </SimpleGrid>

      <Card withBorder radius="md" p={0}>
        <Table verticalSpacing="md" horizontalSpacing="lg" highlightOnHover>
          <Table.Thead>
            <Table.Tr>
              <Table.Th>Project Info</Table.Th>
              <Table.Th>Owner / Lead</Table.Th>
              <Table.Th>RFP Progress</Table.Th>
              <Table.Th>Next Deadline</Table.Th>
              <Table.Th>Status</Table.Th>
              <Table.Th style={{ width: 40 }} />
            </Table.Tr>
          </Table.Thead>
          <Table.Tbody>{projectRows}</Table.Tbody>
        </Table>
      </Card>
    </div>
  );
}

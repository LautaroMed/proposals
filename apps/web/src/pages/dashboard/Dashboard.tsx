import {
  Title,
  Text,
  Group,
  Button,
  Card,
  SimpleGrid,
  ThemeIcon,
  Table,
  ActionIcon,
  Timeline,
  Avatar,
  Divider,
} from "@mantine/core";
import {
  IconCurrencyDollar,
  IconTrophy,
  IconClockHour4,
  IconBolt,
  IconAlertTriangle,
  IconUserExclamation,
  IconDatabaseExclamation,
  IconMessage2,
  IconFileText,
  IconCheck,
  IconArrowRight,
  IconHistory,
} from "@tabler/icons-react";
import { useNavigate } from "react-router-dom";

const metrics = [
  {
    title: "Total Pipeline Value",
    value: "$14.2M",
    diff: "Across 24 Active RFPs",
    icon: IconCurrencyDollar,
    color: "teal",
  },
  { title: "Overall Win Rate", value: "68%", diff: "+5% vs Q1", icon: IconTrophy, color: "grape" },
  {
    title: "Avg. Turnaround Time",
    value: "4 Days",
    diff: "-12% vs Last Quarter",
    icon: IconClockHour4,
    color: "blue",
  },
  {
    title: "AI Auto-Solve Rate",
    value: "72%",
    diff: "Questions answered instantly",
    icon: IconBolt,
    color: "orange",
  },
];

const bottlenecks = [
  {
    id: 1,
    type: "Overdue",
    text: "Acme Corp Q3 Procurement - Security Addendum",
    subtext: "Due 2 days ago • Lead: Bob Engineering",
    icon: IconAlertTriangle,
    color: "red",
    action: "Nudge Lead",
  },
  {
    id: 2,
    type: "Unassigned",
    text: "Globex Enterprise RFP",
    subtext: "Created 4 hours ago • Needs an Owner",
    icon: IconUserExclamation,
    color: "orange",
    action: "Assign",
  },
  {
    id: 3,
    type: "Stale KB",
    text: "SOC2 Compliance Status (Golden Answer)",
    subtext: "Last verified 7 months ago",
    icon: IconDatabaseExclamation,
    color: "blue",
    action: "Review",
  },
];

const recentActivity = [
  {
    id: 1,
    user: "Alice CEO",
    action: "approved Pricing & Licensing Proposal",
    time: "2 hours ago",
    initials: "AC",
    color: "blue",
  },
  {
    id: 2,
    user: "Bob Engineering",
    action: "submitted Initial Vendor Security Questionnaire",
    time: "4 hours ago",
    initials: "BE",
    color: "grape",
  },
  {
    id: 3,
    user: "Carol Sales",
    action: "created new workspace Stark Industries Cloud Migration",
    time: "Yesterday",
    initials: "CS",
    color: "teal",
  },
];

export function Dashboard() {
  const navigate = useNavigate();

  const metricCards = metrics.map((metric) => (
    <Card key={metric.title} withBorder radius="md" padding="lg">
      <Group justify="space-between" mb="xs">
        <Text fz="sm" c="dimmed" fw={500}>
          {metric.title}
        </Text>
        <ThemeIcon color={metric.color} variant="light" size={40} radius="md">
          <metric.icon size={22} stroke={1.5} />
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

  const triageRows = bottlenecks.map((item) => (
    <Table.Tr key={item.id}>
      <Table.Td>
        <Group gap="sm">
          <ThemeIcon color={item.color} variant="light" radius="xl" size="md">
            <item.icon size={16} />
          </ThemeIcon>
          <div>
            <Text fz="sm" fw={500}>
              {item.text}
            </Text>
            <Text fz="xs" c="dimmed">
              {item.subtext}
            </Text>
          </div>
        </Group>
      </Table.Td>
      <Table.Td style={{ textAlign: "right" }}>
        <Button size="xs" variant="light" color={item.color}>
          {item.action}
        </Button>
      </Table.Td>
    </Table.Tr>
  ));

  const activityRows = recentActivity.map((act) => (
    <Group key={act.id} wrap="nowrap" mb="md">
      <Avatar color={act.color} radius="xl" size="md">
        {act.initials}
      </Avatar>
      <div style={{ flex: 1 }}>
        <Text fz="sm">
          <span style={{ fontWeight: 600 }}>{act.user}</span> {act.action}
        </Text>
        <Text fz="xs" c="dimmed">
          {act.time}
        </Text>
      </div>
    </Group>
  ));

  return (
    <div style={{ maxWidth: 1200, margin: "0 auto", padding: "24px 0" }}>
      <Group justify="space-between" mb="xl">
        <div>
          <Title order={2}>Executive Overview</Title>
          <Text c="dimmed">
            Company-wide pipeline health, open bottlenecks, and AI infrastructure status.
          </Text>
        </div>
        <Button onClick={() => navigate("/projects")} rightSection={<IconArrowRight size={16} />}>
          View Operational Portfolio
        </Button>
      </Group>

      {/* Global Metrics */}
      <SimpleGrid cols={{ base: 1, sm: 2, md: 4 }} mb="xl">
        {metricCards}
      </SimpleGrid>

      {/* Triage Area */}
      <Title order={4} mb="md">
        Action Required: Triage
      </Title>
      <Card withBorder radius="md" mb="xl" p={0}>
        <Table verticalSpacing="sm" horizontalSpacing="lg">
          <Table.Tbody>{triageRows}</Table.Tbody>
        </Table>
      </Card>

      {/* Dual Column Feeds */}
      <SimpleGrid cols={{ base: 1, md: 2 }} spacing="xl">
        <div>
          <Group justify="space-between" mb="md">
            <Title order={4}>Recent Activity</Title>
            <ActionIcon variant="subtle" color="gray">
              <IconHistory size={16} />
            </ActionIcon>
          </Group>
          <Card withBorder radius="md" p="lg">
            {activityRows}
            <Button variant="subtle" fullWidth color="gray" size="xs" mt="sm">
              View All Activity
            </Button>
          </Card>
        </div>

        <div>
          <Title order={4} mb="md">
            AI Ingestion Feed
          </Title>
          <Card
            withBorder
            radius="md"
            p="lg"
            style={{ backgroundColor: "var(--mantine-color-gray-0)" }}
          >
            <Timeline active={1} bulletSize={24} lineWidth={2}>
              <Timeline.Item
                bullet={<IconCheck size={12} />}
                title="Generated Master Context"
                color="teal"
              >
                <Text c="dimmed" size="sm">
                  AI successfully synchronized all active Slack channels and recent Drive uploads.
                </Text>
                <Text size="xs" mt={4}>
                  10 minutes ago
                </Text>
              </Timeline.Item>

              <Timeline.Item bullet={<IconMessage2 size={12} />} title="Parsed Slack Thread">
                <Text c="dimmed" size="sm">
                  #sales: "Globex Pricing Constraints"
                </Text>
                <Text size="xs" mt={4}>
                  Extracted 1 pricing constraint • 1 hour ago
                </Text>
              </Timeline.Item>

              <Timeline.Item bullet={<IconFileText size={12} />} title="Indexed PDF Document">
                <Text c="dimmed" size="sm">
                  /Google Drive/Legal/standard_SLA.pdf
                </Text>
                <Text size="xs" mt={4}>
                  Updated SLA definitions • 3 hours ago
                </Text>
              </Timeline.Item>
            </Timeline>
            <Divider my="md" />
            <Button
              variant="subtle"
              fullWidth
              color="blue"
              size="xs"
              onClick={() => navigate("/settings/knowledge")}
            >
              Manage Knowledge Base
            </Button>
          </Card>
        </div>
      </SimpleGrid>
    </div>
  );
}

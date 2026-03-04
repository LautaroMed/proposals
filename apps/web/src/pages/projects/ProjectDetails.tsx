import {
  Title,
  Text,
  Group,
  Button,
  Card,
  Tabs,
  Badge,
  Avatar,
  Table,
  ActionIcon,
  Menu,
  SimpleGrid,
  Timeline,
  ThemeIcon,
  Modal,
  TextInput,
  Select,
} from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import {
  IconArrowLeft,
  IconBriefcase,
  IconSettings,
  IconDotsVertical,
  IconFileText,
  IconUserExclamation,
  IconCalendarEvent,
  IconCheck,
  IconMessage,
  IconPlus,
  IconTrash,
} from "@tabler/icons-react";
import { useNavigate, useParams, useSearchParams } from "react-router-dom";

const mockRFPs = [
  {
    id: "1",
    name: "Initial Vendor Security Questionnaire",
    status: "Submitted",
    deadline: "2026-02-28",
    lead: "Bob Engineering",
    progress: 100,
  },
  {
    id: "2",
    name: "Technical Architecture Deep Dive",
    status: "Drafting",
    deadline: "2026-03-05",
    lead: "Alice CEO",
    progress: 65,
  },
  {
    id: "3",
    name: "Pricing & Licensing Proposal",
    status: "Review",
    deadline: "2026-03-10",
    lead: "Carol Sales",
    progress: 90,
  },
  {
    id: "4",
    name: "Compliance & Legal Addendum",
    status: "Triage",
    deadline: "2026-03-15",
    lead: "Unassigned",
    progress: 0,
  },
];

const mockTeam = [
  { id: 1, name: "Alice CEO", role: "Manager", email: "alice@example.com" },
  { id: 2, name: "Bob Engineering", role: "Collaborator", email: "bob@example.com" },
  { id: 3, name: "Carol Sales", role: "Viewer", email: "carol@example.com" },
];

export function ProjectDetails() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const activeTab = searchParams.get("tab") || "overview";
  const [opened, { open, close }] = useDisclosure(false);

  // Mock project details based on the id
  const projectName = parseInt(id || "1") === 1 ? "Acme Corp Q3 Procurement" : "Project";

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Submitted":
        return "teal";
      case "Review":
        return "blue";
      case "Drafting":
        return "orange";
      case "Triage":
        return "gray";
      default:
        return "gray";
    }
  };

  const rfpRows = mockRFPs.map((rfp) => (
    <Table.Tr key={rfp.id}>
      <Table.Td>
        <Group gap="sm">
          <ThemeIcon variant="light" color="blue" size="md" radius="md">
            <IconFileText size={16} />
          </ThemeIcon>
          <div>
            <Text fz="sm" fw={500}>
              {rfp.name}
            </Text>
            <Text fz="xs" c="dimmed">
              ID: RFP-{rfp.id.padStart(4, "0")}
            </Text>
          </div>
        </Group>
      </Table.Td>
      <Table.Td>
        <Badge color={getStatusColor(rfp.status)} variant="dot">
          {rfp.status}
        </Badge>
      </Table.Td>
      <Table.Td>
        <Group gap="xs">
          {rfp.lead !== "Unassigned" ? (
            <>
              <Avatar size={20} radius="xl" color="grape">
                {rfp.lead.charAt(0)}
              </Avatar>
              <Text fz="sm">{rfp.lead}</Text>
            </>
          ) : (
            <Badge color="red" variant="outline">
              Unassigned
            </Badge>
          )}
        </Group>
      </Table.Td>
      <Table.Td>
        <Text fz="sm">{rfp.deadline}</Text>
      </Table.Td>
      <Table.Td>
        <Menu shadow="md" width={200} position="bottom-end">
          <Menu.Target>
            <ActionIcon variant="subtle" color="gray">
              <IconDotsVertical size={16} />
            </ActionIcon>
          </Menu.Target>
          <Menu.Dropdown>
            <Menu.Item
              leftSection={<IconBriefcase size={14} />}
              onClick={() => navigate(`/projects/${id}/rfps/${rfp.id}`)}
            >
              Open RFP
            </Menu.Item>
            <Menu.Divider />
            <Menu.Label>Admin Actions</Menu.Label>
            <Menu.Item leftSection={<IconUserExclamation size={14} />}>
              Force Reassign Lead
            </Menu.Item>
            <Menu.Item leftSection={<IconCalendarEvent size={14} />}>Adjust Deadline</Menu.Item>
          </Menu.Dropdown>
        </Menu>
      </Table.Td>
    </Table.Tr>
  ));

  const teamRows = mockTeam.map((user) => (
    <Table.Tr key={user.id}>
      <Table.Td>
        <Group gap="sm">
          <Avatar size={26} radius="xl" color="blue">
            {user.name.charAt(0)}
          </Avatar>
          <div>
            <Text fz="sm" fw={500}>
              {user.name}
            </Text>
            <Text fz="xs" c="dimmed">
              {user.email}
            </Text>
          </div>
        </Group>
      </Table.Td>
      <Table.Td>
        <Select
          data={["Manager", "Collaborator", "Viewer"]}
          defaultValue={user.role}
          size="xs"
          style={{ width: 120 }}
        />
      </Table.Td>
      <Table.Td style={{ textAlign: "right" }}>
        <ActionIcon variant="subtle" color="red">
          <IconTrash size={16} />
        </ActionIcon>
      </Table.Td>
    </Table.Tr>
  ));

  return (
    <div style={{ maxWidth: 1200, margin: "0 auto", padding: "24px 0" }}>
      <Group mb="xl">
        <ActionIcon variant="light" size="lg" onClick={() => navigate("/projects")}>
          <IconArrowLeft size={20} />
        </ActionIcon>
        <div>
          <Title order={2}>{projectName}</Title>
          <Group gap="xs" mt={4}>
            <Badge color="blue" variant="light">
              Client: Acme Corp
            </Badge>
            <Badge color="teal" variant="light">
              Status: Active
            </Badge>
            <Text fz="sm" c="dimmed">
              • Owner: Alice CEO
            </Text>
          </Group>
        </div>
        <Button
          variant="default"
          leftSection={<IconSettings size={16} />}
          style={{ marginLeft: "auto" }}
          onClick={open}
        >
          Project Settings
        </Button>
      </Group>

      <Tabs value={activeTab}>
        <Tabs.Panel value="overview">
          <SimpleGrid cols={{ base: 1, md: 3 }} spacing="xl">
            <div style={{ gridColumn: "span 2" }}>
              <Title order={4} mb="md">
                Project Details
              </Title>
              <Card withBorder radius="md" mb="xl">
                <Text fz="sm" c="dimmed" mb="md">
                  This project tracks the ongoing Q3 procurement cycle for Acme Corp. It includes
                  early technical evaluations, full security questionnaires, and the final licensing
                  proposal.
                </Text>
                <SimpleGrid cols={2}>
                  <div>
                    <Text fz="xs" fw={700} c="dimmed" tt="uppercase">
                      Salesforce Opportunity
                    </Text>
                    <Text fz="sm" component="a" href="#" c="blue">
                      OPP-90210-ACME
                    </Text>
                  </div>
                  <div>
                    <Text fz="xs" fw={700} c="dimmed" tt="uppercase">
                      Target Close Date
                    </Text>
                    <Text fz="sm">April 15, 2026</Text>
                  </div>
                </SimpleGrid>
              </Card>

              <Title order={4} mb="md">
                Near End Date RFPs
              </Title>
              <SimpleGrid cols={2}>
                {mockRFPs
                  .slice()
                  .sort((a, b) => new Date(a.deadline).getTime() - new Date(b.deadline).getTime())
                  .slice(0, 2)
                  .map((rfp) => (
                    <Card key={rfp.id} withBorder radius="md">
                      <Group justify="space-between" mb="xs">
                        <Text fw={500} truncate style={{ maxWidth: 180 }}>
                          {rfp.name}
                        </Text>
                        <Badge color={getStatusColor(rfp.status)} variant="dot">
                          {rfp.status}
                        </Badge>
                      </Group>
                      <Group justify="space-between" mt="md">
                        <Group gap="xs">
                          <IconCalendarEvent
                            size={16}
                            style={{ color: "var(--mantine-color-dimmed)" }}
                          />
                          <Text size="sm" c="red" fw={500}>
                            {rfp.deadline}
                          </Text>
                        </Group>
                        <Button
                          size="compact-xs"
                          variant="light"
                          onClick={() => navigate(`/projects/${id}/rfps/${rfp.id}`)}
                        >
                          Open
                        </Button>
                      </Group>
                    </Card>
                  ))}
              </SimpleGrid>
            </div>
            <div>
              <Title order={4} mb="md">
                Recent Activity
              </Title>
              <Card withBorder radius="md">
                <Timeline active={1} bulletSize={24} lineWidth={2}>
                  <Timeline.Item bullet={<IconCheck size={12} />} title="RFP Submitted">
                    <Text c="dimmed" size="sm">
                      Initial Vendor Security Questionnaire submitted by Bob.
                    </Text>
                    <Text size="xs" mt={4}>
                      2 hours ago
                    </Text>
                  </Timeline.Item>
                  <Timeline.Item bullet={<IconMessage size={12} />} title="Comment Added">
                    <Text c="dimmed" size="sm">
                      Alice commented on Technical Architecture Deep Dive.
                    </Text>
                    <Text size="xs" mt={4}>
                      Yesterday
                    </Text>
                  </Timeline.Item>
                  <Timeline.Item bullet={<IconBriefcase size={12} />} title="RFP Imported">
                    <Text c="dimmed" size="sm">
                      Compliance & Legal Addendum uploaded from email.
                    </Text>
                    <Text size="xs" mt={4}>
                      2 days ago
                    </Text>
                  </Timeline.Item>
                </Timeline>
              </Card>
            </div>
          </SimpleGrid>
        </Tabs.Panel>

        <Tabs.Panel value="rfps">
          <Group justify="space-between" mb="md">
            <Title order={4}>In-Flight RFPs</Title>
            <Button size="sm" variant="light" leftSection={<IconBriefcase size={14} />}>
              Import New RFP
            </Button>
          </Group>
          <Card withBorder radius="md" p={0}>
            <Table verticalSpacing="md" horizontalSpacing="lg" highlightOnHover>
              <Table.Thead>
                <Table.Tr>
                  <Table.Th>RFP Document</Table.Th>
                  <Table.Th>Status</Table.Th>
                  <Table.Th>Assigned Lead</Table.Th>
                  <Table.Th>Deadline</Table.Th>
                  <Table.Th style={{ width: 40 }} />
                </Table.Tr>
              </Table.Thead>
              <Table.Tbody>{rfpRows}</Table.Tbody>
            </Table>
          </Card>
        </Tabs.Panel>

        <Tabs.Panel value="team">
          <Group justify="space-between" mb="md">
            <div>
              <Title order={4}>Project Access</Title>
              <Text c="dimmed" fz="sm">
                Manage who has access to view and contribute to RFPs in this project.
              </Text>
            </div>
            <Button variant="light" leftSection={<IconPlus size={14} />}>
              Invite Member
            </Button>
          </Group>
          <Card withBorder radius="md" p={0}>
            <Table verticalSpacing="sm" horizontalSpacing="md">
              <Table.Thead>
                <Table.Tr>
                  <Table.Th>User</Table.Th>
                  <Table.Th>Role</Table.Th>
                  <Table.Th />
                </Table.Tr>
              </Table.Thead>
              <Table.Tbody>{teamRows}</Table.Tbody>
            </Table>
          </Card>
        </Tabs.Panel>
      </Tabs>

      {/* Project Settings Modal */}
      <Modal
        opened={opened}
        onClose={close}
        title={<Title order={4}>Project Settings</Title>}
        size="lg"
      >
        <TextInput label="Project Name" defaultValue={projectName} mb="md" />
        <TextInput label="Client Name" defaultValue="Acme Corp" mb="md" />
        <TextInput
          label="Salesforce Link"
          defaultValue="https://salesforce.com/opp/90210"
          mb="md"
        />
        <Select
          label="Project Status"
          data={["Active", "On Hold", "Completed"]}
          defaultValue="Active"
          mb="xl"
        />
        <Group justify="right">
          <Button variant="default" onClick={close}>
            Cancel
          </Button>
          <Button onClick={close}>Save Changes</Button>
        </Group>
      </Modal>
    </div>
  );
}

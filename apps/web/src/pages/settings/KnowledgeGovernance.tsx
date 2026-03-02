import {
  Title,
  Text,
  Tabs,
  Group,
  Button,
  Card,
  SimpleGrid,
  Badge,
  Modal,
  Switch,
  MultiSelect,
  ThemeIcon,
  Divider,
  Table,
  ActionIcon,
  Alert,
  Timeline,
  TextInput,
  Slider,
} from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import {
  IconPlugConnected,
  IconShieldCheck,
  IconActivity,
  IconSearch,
  IconSettings,
  IconBrandSlack,
  IconBrandGoogleDrive,
  IconBriefcase,
  IconLock,
  IconLockOpen,
  IconAlertTriangle,
  IconEdit,
  IconFileText,
  IconMessage2,
  IconCheck,
  IconWand,
  IconAdjustments,
} from "@tabler/icons-react";
import { useState } from "react";

const integrations = [
  {
    id: "slack",
    name: "Slack",
    icon: IconBrandSlack,
    color: "grape",
    status: "Indexing",
    pulse: true,
    desc: "Sync channels and direct messages.",
  },
  {
    id: "gdrive",
    name: "Google Drive",
    icon: IconBrandGoogleDrive,
    color: "blue",
    status: "Up to date",
    pulse: false,
    desc: "Sync documents, sheets, and presentations.",
  },
  {
    id: "sharepoint",
    name: "SharePoint",
    icon: IconBriefcase,
    color: "teal",
    status: "Disconnected",
    pulse: false,
    desc: "Sync corporate wikis and files.",
  },
  {
    id: "confluence",
    name: "Confluence",
    icon: IconBriefcase,
    color: "blue",
    status: "Disconnected",
    pulse: false,
    desc: "Sync product specs and documentation.",
  },
  {
    id: "jira",
    name: "Jira",
    icon: IconBriefcase,
    color: "cyan",
    status: "Disconnected",
    pulse: false,
    desc: "Sync tickets and release notes.",
  },
];

const goldenAnswers = [
  {
    id: 1,
    question: "What is our SOC2 Status?",
    answer:
      "We are SOC2 Type II compliant as of Q3 2025. The full report is available upon request.",
    verifiedBy: "Alice CEO",
    stale: false,
    locked: true,
  },
  {
    id: 2,
    question: "Who are our main sub-processors?",
    answer: "AWS (Hosting), Snowflake (Data Warehousing), and Datadog (Monitoring).",
    verifiedBy: "Bob Engineering",
    stale: true,
    locked: false,
  },
  {
    id: 3,
    question: "What is the standard SLA for Enterprise?",
    answer: "99.9% uptime guarantee with 24/7 Severity 1 support.",
    verifiedBy: "Alice CEO",
    stale: false,
    locked: true,
  },
];

const lostQuestions = [
  {
    id: 1,
    text: "Does the platform support SCIM provisioning for custom IdPs?",
    askedBy: "Sales Team",
    date: "2 hours ago",
  },
  {
    id: 2,
    text: "What are the exact rate limits for the Analytics API?",
    askedBy: "Partner Engineering",
    date: "1 day ago",
  },
];

export function KnowledgeGovernance() {
  const [opened, { open, close }] = useDisclosure(false);
  const [selectedIntegration, setSelectedIntegration] = useState<
    (typeof integrations)[number] | null
  >(null);

  const openConfig = (integration: (typeof integrations)[number]) => {
    setSelectedIntegration(integration);
    open();
  };

  const integrationCards = integrations.map((int) => (
    <Card key={int.id} withBorder radius="md" padding="lg">
      <Group justify="space-between" mb="md">
        <ThemeIcon size="xl" radius="md" variant="light" color={int.color}>
          <int.icon size={26} stroke={1.5} />
        </ThemeIcon>
        <Badge
          color={int.status === "Indexing" ? "teal" : int.status === "Up to date" ? "blue" : "gray"}
          variant={int.pulse ? "dot" : "light"}
        >
          {int.status}
        </Badge>
      </Group>

      <Text fw={600} fz="lg" mb="xs">
        {int.name}
      </Text>
      <Text fz="sm" c="dimmed" mb="xl" style={{ minHeight: 40 }}>
        {int.desc}
      </Text>

      <Button
        variant={int.status === "Disconnected" ? "light" : "default"}
        fullWidth
        leftSection={int.status !== "Disconnected" ? <IconSettings size={16} /> : undefined}
        onClick={() => openConfig(int)}
      >
        {int.status === "Disconnected" ? "Connect" : "Configure"}
      </Button>
    </Card>
  ));

  const goldenRows = goldenAnswers.map((item) => (
    <Table.Tr key={item.id}>
      <Table.Td>
        <Text fz="sm" fw={500}>
          {item.question}
        </Text>
        <Text fz="xs" c="dimmed" mt="xs">
          {item.answer}
        </Text>
      </Table.Td>
      <Table.Td>
        <Group gap="xs">
          <Badge color="blue" variant="light">
            Verified by {item.verifiedBy}
          </Badge>
          {item.stale && (
            <Badge color="orange" variant="light" leftSection={<IconAlertTriangle size={10} />}>
              Stale ({">"}6 months)
            </Badge>
          )}
        </Group>
      </Table.Td>
      <Table.Td>
        <Group gap="xs" justify="flex-end">
          <ActionIcon variant="subtle" color="gray">
            <IconEdit size={16} />
          </ActionIcon>
          <ActionIcon variant="subtle" color={item.locked ? "teal" : "gray"}>
            {item.locked ? <IconLock size={16} /> : <IconLockOpen size={16} />}
          </ActionIcon>
        </Group>
      </Table.Td>
    </Table.Tr>
  ));

  const lostRows = lostQuestions.map((q) => (
    <Table.Tr key={q.id}>
      <Table.Td>
        <Text fz="sm" fw={500}>
          {q.text}
        </Text>
        <Text fz="xs" c="dimmed">
          Failed queries from: {q.askedBy} • {q.date}
        </Text>
      </Table.Td>
      <Table.Td style={{ textAlign: "right" }}>
        <Button size="xs" variant="light" color="blue" leftSection={<IconEdit size={14} />}>
          Add Answer
        </Button>
      </Table.Td>
    </Table.Tr>
  ));

  return (
    <div style={{ maxWidth: 1000, margin: "0 auto" }}>
      <Group justify="space-between" mb="xl">
        <div>
          <Title order={2}>Knowledge Base</Title>
          <Text c="dimmed">
            Control Tower: Manage AI source connectivity, golden answers, and model ingestion.
          </Text>
        </div>
      </Group>

      <Tabs defaultValue="sources">
        <Tabs.List mb="md">
          <Tabs.Tab value="sources" leftSection={<IconPlugConnected size={16} />}>
            Source Connectivity
          </Tabs.Tab>
          <Tabs.Tab value="golden" leftSection={<IconShieldCheck size={16} />}>
            Golden Answer Vault
          </Tabs.Tab>
          <Tabs.Tab value="confidence" leftSection={<IconActivity size={16} />}>
            Confidence & Logs
          </Tabs.Tab>
          <Tabs.Tab value="discovery" leftSection={<IconSearch size={16} />}>
            Search & Discovery
          </Tabs.Tab>
        </Tabs.List>

        <Tabs.Panel value="sources">
          <Title order={4} mb="sm">
            Integration Gallery
          </Title>
          <Text c="dimmed" mb="xl">
            Connect live tools to continuously refresh the AI's knowledge without manual uploads.
          </Text>
          <SimpleGrid cols={{ base: 1, sm: 2, lg: 3 }}>{integrationCards}</SimpleGrid>
        </Tabs.Panel>

        <Tabs.Panel value="golden">
          <Group justify="space-between" align="flex-end" mb="lg">
            <div>
              <Title order={4} mb="sm">
                Verification Queue
              </Title>
              <Text c="dimmed" fz="sm">
                High-stakes Q&A pairs that the AI must use exactly as written.
              </Text>
            </div>
            <Button variant="light">Add Golden Answer</Button>
          </Group>

          <Alert
            mb="xl"
            icon={<IconAlertTriangle size={16} />}
            title="1 Conflict Detected - Slack (#sales) vs Golden Answer"
            color="orange"
            variant="light"
          >
            A recent message from <b>Bob Engineering</b> in <b>#sales</b> mentions "We just migrated
            from AWS to GCP." This contradicts your Golden Answer for "Who are our main
            sub-processors?".
            <Group mt="md">
              <Button size="xs" color="orange">
                Update Golden Answer
              </Button>
              <Button size="xs" variant="subtle" color="gray">
                Ignore Slack Flag
              </Button>
            </Group>
          </Alert>

          <Card withBorder radius="md" p={0}>
            <Table verticalSpacing="md" horizontalSpacing="lg">
              <Table.Thead>
                <Table.Tr>
                  <Table.Th>Q&A Pair</Table.Th>
                  <Table.Th>Metadata</Table.Th>
                  <Table.Th style={{ textAlign: "right" }}>Actions</Table.Th>
                </Table.Tr>
              </Table.Thead>
              <Table.Tbody>{goldenRows}</Table.Tbody>
            </Table>
          </Card>
        </Tabs.Panel>

        <Tabs.Panel value="confidence">
          <SimpleGrid cols={{ base: 1, md: 2 }} spacing="xl">
            <div>
              <Title order={4} mb="sm">
                The "I'm Lost" List
              </Title>
              <Text c="dimmed" fz="sm" mb="md">
                Common questions from RFP generation that the AI couldn't confidentally answer.
              </Text>

              <Card withBorder radius="md" p={0}>
                <Table verticalSpacing="sm" horizontalSpacing="md">
                  <Table.Tbody>{lostRows}</Table.Tbody>
                </Table>
              </Card>
            </div>

            <div>
              <Title order={4} mb="sm">
                Real-time Ingestion Feed
              </Title>
              <Text c="dimmed" fz="sm" mb="md">
                A live log of what the AI "shredder" is reading and indexing. Trust but verify.
              </Text>

              <Card
                withBorder
                radius="md"
                p="lg"
                style={{ backgroundColor: "var(--mantine-color-gray-0)" }}
              >
                <Timeline active={0} bulletSize={24} lineWidth={2}>
                  <Timeline.Item bullet={<IconMessage2 size={12} />} title="Parsed Slack Thread">
                    <Text c="dimmed" size="sm">
                      #engineering-qa: "Q3 Roadmap Delivery"
                    </Text>
                    <Text size="xs" mt={4}>
                      Extracted 2 technical facts • 2 minutes ago
                    </Text>
                  </Timeline.Item>

                  <Timeline.Item bullet={<IconFileText size={12} />} title="Indexed PDF Document">
                    <Text c="dimmed" size="sm">
                      /Google Drive/Legal/Privacy_Policy_v4.pdf
                    </Text>
                    <Text size="xs" mt={4}>
                      Updated compliance clauses • 14 minutes ago
                    </Text>
                  </Timeline.Item>

                  <Timeline.Item
                    bullet={<IconFileText size={12} />}
                    title="Indexed Confluence Wiki"
                  >
                    <Text c="dimmed" size="sm">
                      Space: Architecture / Page: Microservices Overview
                    </Text>
                    <Text size="xs" mt={4}>
                      Found 14 new endpoints • 2 hours ago
                    </Text>
                  </Timeline.Item>

                  <Timeline.Item
                    bullet={<IconCheck size={12} />}
                    title="Nightly Global Re-index"
                    color="teal"
                  >
                    <Text c="dimmed" size="sm">
                      Verified integrity of vector embeddings.
                    </Text>
                    <Text size="xs" mt={4}>
                      System • 12 hours ago
                    </Text>
                  </Timeline.Item>
                </Timeline>
              </Card>
            </div>
          </SimpleGrid>
        </Tabs.Panel>

        <Tabs.Panel value="discovery">
          <SimpleGrid cols={{ base: 1, md: 2 }} spacing="xl">
            <div>
              <Title order={4} mb="sm">
                Try the AI
              </Title>
              <Text c="dimmed" fz="sm" mb="md">
                Test the AI's current knowledge graph. Type a common RFP question to see what it
                generates.
              </Text>

              <Card withBorder radius="md">
                <TextInput
                  placeholder="What is our SOC2 status?"
                  rightSection={
                    <ActionIcon color="blue" variant="filled">
                      <IconWand size={16} />
                    </ActionIcon>
                  }
                  mb="xl"
                />

                <Title order={6} mb="xs">
                  AI Generated Response (Traceability View)
                </Title>
                <Card withBorder radius="md" bg="var(--mantine-color-gray-0)">
                  <Text fz="sm">
                    We are SOC2 Type II compliant as of Q3 2025. The full report is available upon
                    request.
                  </Text>
                  <Divider my="sm" />
                  <Text fz="xs" c="dimmed" fw={600}>
                    Citations (Click to view source window):
                  </Text>
                  <Group gap="xs" mt="xs">
                    <Badge
                      variant="outline"
                      color="orange"
                      leftSection={<IconShieldCheck size={10} />}
                      style={{ cursor: "pointer" }}
                    >
                      Golden Answer #1
                    </Badge>
                    <Badge
                      variant="outline"
                      color="blue"
                      leftSection={<IconFileText size={10} />}
                      style={{ cursor: "pointer" }}
                    >
                      Security_Certifications_Q3.pdf (Page 2)
                    </Badge>
                  </Group>
                </Card>
              </Card>
            </div>

            <div>
              <Title order={4} mb="sm">
                <IconAdjustments size={18} style={{ verticalAlign: "middle", marginRight: 8 }} />
                The "Anti-Hallucination" Toggle
              </Title>
              <Text c="dimmed" fz="sm" mb="md">
                Set your risk tolerance for AI generation. A stricter policy requires higher
                confidence scores.
              </Text>

              <Card withBorder radius="md">
                <Text fw={600} mb="xs">
                  Strictness Slider
                </Text>

                <Slider
                  color="blue"
                  marks={[
                    { value: 0, label: "Creative (High Volume)" },
                    { value: 50, label: "Balanced" },
                    { value: 100, label: "Strict (High Trust)" },
                  ]}
                  defaultValue={100}
                  mb="xl"
                />
                <Text fz="sm" c="dimmed" mt="xl">
                  <br />
                  <b>Currently Set to Strict:</b> The AI will only provide an answer to an RFP if it
                  finds a source document match with {">"}90% confidence or an exact Golden Answer.
                  Otherwise, it will add the question to the "I'm Lost" list.
                </Text>
              </Card>
            </div>
          </SimpleGrid>
        </Tabs.Panel>
      </Tabs>

      {/* Configuration Modal */}
      <Modal
        opened={opened}
        onClose={close}
        title={<Title order={4}>Configure {selectedIntegration?.name}</Title>}
        size="lg"
      >
        {selectedIntegration && (
          <>
            <Title order={5} mb="md">
              The "Scope" Toggle
            </Title>
            <Text fz="sm" c="dimmed" mb="md">
              Select specific boundaries to prevent the AI from indexing sensitive areas.
            </Text>

            <MultiSelect
              label={
                selectedIntegration.id === "slack" ? "Allowed Channels" : "Allowed Folders/Spaces"
              }
              placeholder="Select areas to sync"
              data={
                selectedIntegration.id === "slack"
                  ? ["#engineering-qa", "#product-updates", "#general", "#sales-rfps"]
                  : [
                      "/Legal/Public",
                      "/Technical-Specs",
                      "/Marketing/Collateral",
                      "/RFPs/Past-Wins",
                    ]
              }
              defaultValue={
                selectedIntegration.id === "slack"
                  ? ["#engineering-qa", "#product-updates"]
                  : ["/Technical-Specs"]
              }
              mb="xl"
              searchable
            />

            {selectedIntegration.id === "slack" && (
              <>
                <Divider my="md" />
                <Title order={5} mb="sm">
                  "Ambient" Listening
                </Title>
                <Card withBorder radius="md">
                  <Group justify="space-between" align="center">
                    <div>
                      <Text fw={600}>Enable Auto-Learning</Text>
                      <Text fz="sm" c="dimmed">
                        Allow the AI to extract new facts and Q&A pairs from allowed channels in
                        real-time without human intervention.
                      </Text>
                    </div>
                    <Switch size="lg" onLabel="ON" offLabel="OFF" defaultChecked />
                  </Group>
                </Card>
              </>
            )}

            <Group justify="right" mt="xl">
              <Button variant="default" onClick={close}>
                Cancel
              </Button>
              <Button onClick={close}>Save Configuration</Button>
            </Group>
          </>
        )}
      </Modal>
    </div>
  );
}

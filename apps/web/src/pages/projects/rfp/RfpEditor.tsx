import { Title, Group, Badge, Avatar, Text, Button, ActionIcon, Card } from "@mantine/core";
import { IconArrowLeft, IconDotsVertical, IconCheck } from "@tabler/icons-react";
import { useNavigate, useParams } from "react-router-dom";
import { BlockEditor } from "@/components/editor/BlockEditor";

export function RfpEditor() {
  const navigate = useNavigate();
  const { projectId, id } = useParams();

  const mockName = id === "2" ? "Technical Architecture Deep Dive" : "RFP Document";
  const mockLead = id === "2" ? "Alice CEO" : "Unassigned";

  return (
    <div style={{ maxWidth: 900, margin: "0 auto", padding: "24px 0 100px 0" }}>
      <Group mb="xl" justify="space-between">
        <Group gap="md">
          <ActionIcon variant="light" size="lg" onClick={() => navigate(`/projects/${projectId}`)}>
            <IconArrowLeft size={20} />
          </ActionIcon>
          <div>
            <Title order={3}>{mockName}</Title>
            <Group gap="xs" mt={4}>
              <Badge color="orange" variant="light">
                Status: Drafting
              </Badge>
              <Badge color="blue" variant="outline">
                Due: March 5th
              </Badge>
            </Group>
          </div>
        </Group>

        <Group gap="sm">
          {mockLead !== "Unassigned" && (
            <Group gap="xs" mr="md">
              <Avatar size={24} radius="xl" color="grape">
                {mockLead.charAt(0)}
              </Avatar>
              <Text fz="sm" c="dimmed">
                {mockLead}
              </Text>
            </Group>
          )}
          <Button variant="light" color="indigo">
            AI Auto-Solve
          </Button>
          <Button leftSection={<IconCheck size={16} />}>Mark Ready</Button>
          <ActionIcon variant="subtle" color="gray" size="lg">
            <IconDotsVertical size={20} />
          </ActionIcon>
        </Group>
      </Group>

      <Card
        withBorder
        radius="md"
        p={40}
        shadow="sm"
        style={{ overflow: "visible", marginBottom: 200 }}
      >
        <BlockEditor />
      </Card>
    </div>
  );
}

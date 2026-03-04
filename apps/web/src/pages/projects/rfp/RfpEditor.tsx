import { Title, Group, Badge, Avatar, Text, Button, ActionIcon, Card } from "@mantine/core";
import { IconDotsVertical, IconCheck } from "@tabler/icons-react";
import { useParams, useSearchParams } from "react-router-dom";
import { BlockEditor } from "@/components/editor/BlockEditor";
import { RfpManager } from "@/components/editor/RfpManager";
import { RfpExport } from "@/components/editor/RfpExport";

export function RfpEditor() {
  const [searchParams] = useSearchParams();
  const mode = searchParams.get("mode") || "edit";

  const { id } = useParams();

  const mockName = id === "2" ? "Technical Architecture Deep Dive" : "RFP Document";
  const mockLead = id === "2" ? "Alice CEO" : "Unassigned";

  return (
    <div style={{ maxWidth: 900, margin: "0 auto", padding: "24px 0 100px 0" }}>
      <Group mb="xl" justify="space-between">
        <Group gap="md">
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

      {mode === "manage" ? (
        <RfpManager />
      ) : mode === "export" ? (
        <RfpExport />
      ) : (
        <Card
          withBorder
          radius="md"
          p={40}
          shadow="sm"
          style={{ overflow: "visible", marginBottom: 200 }}
        >
          <BlockEditor mode={mode as "edit" | "preview"} />
        </Card>
      )}
    </div>
  );
}

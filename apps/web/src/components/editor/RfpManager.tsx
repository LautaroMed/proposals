import { Stack, TextInput, Select, Textarea, Button, Paper, Group, Title } from "@mantine/core";

export function RfpManager() {
  return (
    <Paper withBorder p="xl" radius="md" style={{ maxWidth: 600, margin: "0 auto" }}>
      <Title order={4} mb="xl">
        RFP Details & Metadata
      </Title>
      <Stack gap="md">
        <TextInput
          label="RFP Title"
          placeholder="Enter explicit title"
          defaultValue="Technical Architecture Deep Dive"
        />

        <Select
          label="Lead Assignee"
          placeholder="Select lead"
          data={["Alice CEO", "Bob CTO", "Charlie Dev"]}
          defaultValue="Alice CEO"
        />

        <Select
          label="Status"
          placeholder="Select status"
          data={["Drafting", "In Review", "Ready", "Submitted"]}
          defaultValue="Drafting"
        />

        <TextInput label="Due Date" type="date" defaultValue="2024-03-05" />

        <Textarea
          label="Internal Notes"
          placeholder="Add private notes or instructions for the team..."
          minRows={4}
        />

        <Group justify="flex-end" mt="md">
          <Button variant="light" color="gray">
            Cancel
          </Button>
          <Button color="blue">Save Changes</Button>
        </Group>
      </Stack>
    </Paper>
  );
}

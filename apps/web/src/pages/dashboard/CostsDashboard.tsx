import { Title, Text, Card, Group } from "@mantine/core";

export function CostsDashboard() {
  return (
    <div style={{ maxWidth: 1200, margin: "0 auto", padding: "24px 0" }}>
      <Group mb="xl">
        <div>
          <Title order={2}>Costs & Usage</Title>
          <Text c="dimmed">Overview of platform expenditure and AI token consumption.</Text>
        </div>
      </Group>
      <Card withBorder radius="md">
        <Text>Coming soon: Detailed cost breakdowns and billing configuration.</Text>
      </Card>
    </div>
  );
}

import { Stack, Paper, Title, Text, Group, Button, ThemeIcon } from "@mantine/core";
import { IconFileTypePdf, IconFileSpreadsheet, IconDownload } from "@tabler/icons-react";

export function RfpExport() {
  return (
    <Paper withBorder p="xl" radius="md" style={{ maxWidth: 600, margin: "0 auto" }}>
      <Title order={4} mb="md">
        Export Options
      </Title>
      <Text c="dimmed" mb="xl" size="sm">
        Generate a standalone file from the current RFP document. PDF includes complete styling and
        structure, while Excel focuses on data table extraction.
      </Text>

      <Stack gap="md">
        <Paper withBorder p="md" radius="md">
          <Group wrap="nowrap" align="flex-start">
            <ThemeIcon size={48} radius="md" variant="light" color="red">
              <IconFileTypePdf size={28} />
            </ThemeIcon>
            <div style={{ flex: 1 }}>
              <Text fw={500}>Export as PDF</Text>
              <Text size="xs" c="dimmed" mb="sm">
                Best for client distribution. Includes full styling, TOC, and rich text blocks
                formatted for printing.
              </Text>
              <Button
                variant="light"
                color="red"
                size="xs"
                leftSection={<IconDownload size={14} />}
              >
                Download PDF
              </Button>
            </div>
          </Group>
        </Paper>

        <Paper withBorder p="md" radius="md">
          <Group wrap="nowrap" align="flex-start">
            <ThemeIcon size={48} radius="md" variant="light" color="green">
              <IconFileSpreadsheet size={28} />
            </ThemeIcon>
            <div style={{ flex: 1 }}>
              <Text fw={500}>Export as Excel Component</Text>
              <Text size="xs" c="dimmed" mb="sm">
                Best for internal data manipulation. Extracts all Table blocks into individual
                worksheet tabs.
              </Text>
              <Button
                variant="light"
                color="green"
                size="xs"
                leftSection={<IconDownload size={14} />}
              >
                Download XLSX
              </Button>
            </div>
          </Group>
        </Paper>
      </Stack>
    </Paper>
  );
}

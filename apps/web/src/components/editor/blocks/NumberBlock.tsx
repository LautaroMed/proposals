/* eslint-disable @typescript-eslint/no-explicit-any */
import { NumberInput, TextInput, Box, Group, Text } from "@mantine/core";
import type { Block } from "@/types/editor";

interface NumberBlockProps {
  block: Block;
  autoFocus?: boolean;
  outlineIndex?: string;
  onChange: (id: string, content: any) => void;
  onKeyDown: (e: React.KeyboardEvent<HTMLInputElement>, blockId: string) => void;
}

export function NumberBlock({
  block,
  autoFocus,
  outlineIndex,
  onChange,
  onKeyDown,
}: NumberBlockProps) {
  return (
    <Box py="xs" pl="sm">
      <Group wrap="nowrap" align="center" gap="xs" mb={8}>
        {outlineIndex && <Text fw={600}>{outlineIndex}</Text>}
        <TextInput
          id={`block-${block.id}`}
          variant="unstyled"
          placeholder="Number prompt (e.g. Employee Count)"
          value={block.content.prompt || ""}
          onChange={(e) => onChange(block.id, { ...block.content, prompt: e.currentTarget.value })}
          onKeyDown={(e) => onKeyDown(e, block.id)}
          autoFocus={autoFocus}
          styles={{
            input: { fontSize: "16px", fontWeight: 500, padding: 0, minHeight: "auto", flex: 1 },
          }}
        />
      </Group>
      <NumberInput
        mt="xs"
        placeholder="Enter number..."
        value={block.content.value || ""}
        onChange={(val) => onChange(block.id, { ...block.content, value: val })}
        hideControls
        styles={{ input: { width: 200 } }}
      />
    </Box>
  );
}

/* eslint-disable @typescript-eslint/no-explicit-any */
import { Box, Checkbox, TextInput, Group, ActionIcon, Button, Text } from "@mantine/core";
import { IconPlus, IconX } from "@tabler/icons-react";
import type { Block } from "@/types/editor";

interface MultipleOptionBlockProps {
  block: Block;
  autoFocus?: boolean;
  outlineIndex?: string;
  mode?: "edit" | "preview";
  onChange: (id: string, content: any) => void;
  onKeyDown: (e: React.KeyboardEvent<HTMLInputElement>, blockId: string) => void;
}

export function MultipleOptionBlock({
  block,
  autoFocus,
  outlineIndex,
  mode = "edit",
  onChange,
  onKeyDown,
}: MultipleOptionBlockProps) {
  const prompt = block.content.prompt || "";
  const options = block.content.options || ["Option 1"];
  const values = block.content.values || [];

  const addOption = () => {
    onChange(block.id, { ...block.content, options: [...options, `Option ${options.length + 1}`] });
  };

  const updateOption = (index: number, newText: string) => {
    const newOptions = [...options];
    newOptions[index] = newText;
    onChange(block.id, { ...block.content, options: newOptions });
  };

  const removeOption = (index: number) => {
    if (options.length <= 1) return;
    const newOptions = options.filter((_: string, i: number) => i !== index);
    onChange(block.id, { ...block.content, options: newOptions });
  };

  const toggleValue = (opt: string) => {
    const newValues = values.includes(opt)
      ? values.filter((v: string) => v !== opt)
      : [...values, opt];
    onChange(block.id, { ...block.content, values: newValues });
  };

  return (
    <Box py="xs" pl="sm">
      <Group wrap="nowrap" align="center" gap="xs" mb={8}>
        {outlineIndex && <Text fw={600}>{outlineIndex}</Text>}
        <TextInput
          id={`block-${block.id}`}
          variant="unstyled"
          placeholder={mode === "edit" ? "Question prompt (multiple answers)..." : ""}
          value={prompt}
          onChange={
            mode === "edit"
              ? (e) => onChange(block.id, { ...block.content, prompt: e.currentTarget.value })
              : undefined
          }
          onKeyDown={mode === "edit" ? (e) => onKeyDown(e, block.id) : undefined}
          autoFocus={autoFocus}
          readOnly={mode === "preview"}
          styles={{
            input: { fontSize: "16px", fontWeight: 500, padding: 0, minHeight: "auto", flex: 1 },
          }}
        />
      </Group>

      {options.map((opt: string, idx: number) => (
        <Group key={idx} gap="xs" mb="xs" wrap="nowrap">
          <Checkbox
            checked={values.includes(opt)}
            onChange={mode === "edit" ? () => toggleValue(opt) : undefined}
            disabled={mode === "preview"}
            style={{ cursor: mode === "edit" ? "pointer" : "default" }}
          />
          <TextInput
            variant="unstyled"
            value={opt}
            placeholder={mode === "edit" ? "Option text" : ""}
            onChange={mode === "edit" ? (e) => updateOption(idx, e.currentTarget.value) : undefined}
            readOnly={mode === "preview"}
            styles={{ input: { height: 24, minHeight: 24, fontSize: 14 } }}
            style={{ flex: 1 }}
          />
          {mode === "edit" && (
            <ActionIcon variant="subtle" color="gray" size="sm" onClick={() => removeOption(idx)}>
              <IconX size={14} />
            </ActionIcon>
          )}
        </Group>
      ))}

      {mode === "edit" && (
        <Button
          size="compact-xs"
          variant="subtle"
          leftSection={<IconPlus size={12} />}
          onClick={addOption}
          mt={4}
        >
          Add Option
        </Button>
      )}
    </Box>
  );
}

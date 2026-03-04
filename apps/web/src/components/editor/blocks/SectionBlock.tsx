/* eslint-disable @typescript-eslint/no-explicit-any */
import TextareaAutosize from "react-textarea-autosize";
import { Group, Text } from "@mantine/core";
import type { Block } from "@/types/editor";

interface SectionBlockProps {
  block: Block;
  autoFocus?: boolean;
  outlineIndex?: string;
  mode?: "edit" | "preview";
  onChange: (id: string, content: any) => void;
  onKeyDown: (e: React.KeyboardEvent<HTMLTextAreaElement>, blockId: string) => void;
}

export function SectionBlock({
  block,
  autoFocus,
  outlineIndex,
  mode = "edit",
  onChange,
  onKeyDown,
}: SectionBlockProps) {
  return (
    <Group wrap="nowrap" align="flex-start" gap="sm">
      {outlineIndex && (
        <Text size="xl" fw={600} mt={16}>
          {outlineIndex}
        </Text>
      )}
      <TextareaAutosize
        id={`block-${block.id}`}
        value={block.content.text || ""}
        onChange={
          mode === "edit"
            ? (e) => onChange(block.id, { ...block.content, text: e.target.value })
            : undefined
        }
        onKeyDown={mode === "edit" ? (e) => onKeyDown(e, block.id) : undefined}
        autoFocus={autoFocus}
        readOnly={mode === "preview"}
        placeholder={mode === "edit" ? "Heading" : ""}
        style={{
          width: "100%",
          resize: "none",
          border: "none",
          outline: "none",
          backgroundColor: "transparent",
          fontSize: "24px",
          fontWeight: 600,
          lineHeight: "1.2",
          padding: "16px 0 8px",
          color: "var(--mantine-color-text)",
          fontFamily: "inherit",
        }}
      />
    </Group>
  );
}

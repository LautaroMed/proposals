/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useRef } from "react";
import { Paper, Text, Group, UnstyledButton, Stack } from "@mantine/core";
import {
  IconTextSize,
  IconHeading,
  Icon123,
  IconCircleDot,
  IconSquareCheck,
  IconTable,
} from "@tabler/icons-react";
import type { BlockType } from "@/types/editor";

interface SlashMenuProps {
  opened: boolean;
  x: number;
  y: number;
  onSelect: (type: BlockType) => void;
  onClose: () => void;
}

const MENU_ITEMS: { type: BlockType; label: string; icon: any; description: string }[] = [
  {
    type: "text",
    label: "Text",
    icon: IconTextSize,
    description: "Start writing with plain text.",
  },
  {
    type: "section",
    label: "Section Heading",
    icon: IconHeading,
    description: "Large section heading.",
  },
  {
    type: "number",
    label: "Number Input",
    icon: Icon123,
    description: "Prompt the user for a numeric value.",
  },
  {
    type: "single_option",
    label: "Single Option",
    icon: IconCircleDot,
    description: "Radio button selection.",
  },
  {
    type: "multiple_option",
    label: "Multiple Option",
    icon: IconSquareCheck,
    description: "Checkbox multi-selection.",
  },
  {
    type: "table",
    label: "Table Grid",
    icon: IconTable,
    description: "Add a spreadsheet-like table.",
  },
];

export function SlashMenu({ opened, x, y, onSelect, onClose }: SlashMenuProps) {
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!opened) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        onClose();
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [opened, onClose]);

  if (!opened) return null;

  return (
    <div
      ref={menuRef}
      style={{
        position: "absolute",
        top: y,
        left: x,
        width: 300,
        zIndex: 1000,
      }}
    >
      <Paper
        withBorder
        p="xs"
        shadow="lg"
        radius="md"
        style={{ backgroundColor: "var(--mantine-color-body)" }}
      >
        <Text size="xs" fw={700} c="dimmed" mb="xs" tt="uppercase" px="xs">
          Basic Blocks
        </Text>
        <Stack gap={2}>
          {MENU_ITEMS.map((item) => (
            <UnstyledButton
              key={item.type}
              onMouseDown={(e) => {
                e.preventDefault();
                onSelect(item.type);
              }}
              p="xs"
              style={{
                borderRadius: "4px",
              }}
            >
              <Group gap="sm" wrap="nowrap">
                <Paper p={6} withBorder radius="md">
                  <item.icon size={18} stroke={1.5} />
                </Paper>
                <div>
                  <Text size="sm" fw={500}>
                    {item.label}
                  </Text>
                  <Text size="xs" c="dimmed">
                    {item.description}
                  </Text>
                </div>
              </Group>
            </UnstyledButton>
          ))}
        </Stack>
      </Paper>
    </div>
  );
}

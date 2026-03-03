/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState, useRef, useEffect } from "react";
import { Box, Text, ActionIcon } from "@mantine/core";
import { v4 as uuidv4 } from "uuid";
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
} from "@dnd-kit/core";
import {
  arrayMove,
  SortableContext,
  verticalListSortingStrategy,
  sortableKeyboardCoordinates,
  useSortable,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { IconGridDots, IconPlus } from "@tabler/icons-react";
import type { Block, BlockType } from "@/types/editor";
import { BlockRenderer } from "./BlockRenderer";
import { SlashMenu } from "./SlashMenu";

interface SortableBlockItemProps {
  id: string;
  focused: boolean;
  onClick: () => void;
  onInsertBlock: () => void;
  children: React.ReactNode;
}

function SortableBlockItem({
  id,
  focused,
  onClick,
  onInsertBlock,
  children,
}: SortableBlockItemProps) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id,
  });
  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.4 : 1,
    marginBottom: 4,
    padding: "4px 8px",
    border: focused ? "1px solid var(--mantine-color-gray-3)" : "1px solid transparent",
    borderRadius: 8,
    backgroundColor: focused ? "var(--mantine-color-gray-0)" : "transparent",
  };

  return (
    <div ref={setNodeRef} style={style} onClick={onClick}>
      <div style={{ display: "flex", gap: "8px" }}>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            opacity: focused ? 1 : 0,
            transition: "opacity 0.2s",
          }}
        >
          <ActionIcon
            size="sm"
            variant="subtle"
            color="black"
            onClick={(e) => {
              e.stopPropagation();
              onInsertBlock();
            }}
          >
            <IconPlus size={14} />
          </ActionIcon>
          <div
            {...attributes}
            {...listeners}
            style={{
              padding: "4px",
              cursor: "grab",
              display: "flex",
              color: "var(--mantine-color-gray-5)",
            }}
          >
            <IconGridDots size={14} />
          </div>
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>{children}</div>
      </div>
    </div>
  );
}

export function BlockEditor() {
  const [blocks, setBlocks] = useState<Block[]>([
    { id: uuidv4(), type: "section", content: { text: "Technical Architecture Deep Dive" } },
    {
      id: uuidv4(),
      type: "text",
      content: {
        text: "Below you will find the architectural requirements and vendor questionnaires.",
      },
    },
    { id: uuidv4(), type: "section", content: { text: "1. Vendor Infrastructure" } },
    {
      id: uuidv4(),
      type: "single_option",
      content: {
        prompt: "Where is your platform hosted?",
        options: ["AWS", "GCP", "Azure", "On-Premise"],
        value: "",
      },
    },
    {
      id: uuidv4(),
      type: "multiple_option",
      content: {
        prompt: "Which compliance certifications do you hold?",
        options: ["SOC 2 Type II", "ISO 27001", "HIPAA", "GDPR"],
        values: [],
      },
    },
    {
      id: uuidv4(),
      type: "number",
      content: {
        prompt: "What is your average uptime percentage? (e.g. 99.99)",
        value: "",
      },
    },
    { id: uuidv4(), type: "section", content: { text: "2. SLA Commitments" } },
    {
      id: uuidv4(),
      type: "table",
      content: {
        prompt: "Please provide your Support SLA response times based on severity levels:",
        columns: [
          { key: "severity", name: "Severity Level", editable: true },
          { key: "response_time", name: "Response Time", editable: true },
          { key: "resolution_time", name: "Resolution Time", editable: true },
        ],
        rows: [
          { id: 1, severity: "Sev 1 (Critical)", response_time: "", resolution_time: "" },
          { id: 2, severity: "Sev 2 (High)", response_time: "", resolution_time: "" },
          { id: 3, severity: "Sev 3 (Normal)", response_time: "", resolution_time: "" },
        ],
      },
    },
    { id: uuidv4(), type: "text", content: { text: "" } },
  ]);

  const [focusedBlockId, setFocusedBlockId] = useState<string | null>(null);
  const [slashMenuState, setSlashMenuState] = useState<{
    opened: boolean;
    x: number;
    y: number;
    blockId: string | null;
  }>({
    opened: false,
    x: 0,
    y: 0,
    blockId: null,
  });

  const containerRef = useRef<HTMLDivElement>(null);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }),
  );

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (over && active.id !== over.id) {
      setBlocks((items) => {
        const oldIndex = items.findIndex((t) => t.id === active.id);
        const newIndex = items.findIndex((t) => t.id === over.id);
        return arrayMove(items, oldIndex, newIndex);
      });
    }
  };

  let currentSection = 0;
  let currentQuestion = 0;
  const blocksWithNumbering = blocks.map((block) => {
    let outlineIndex = undefined;
    if (block.type === "section") {
      currentSection++;
      currentQuestion = 0;
      outlineIndex = `${currentSection}.`;
    } else if (["number", "single_option", "multiple_option", "table"].includes(block.type)) {
      currentQuestion++;
      outlineIndex = `${currentSection}.${currentQuestion}`;
    }
    return { ...block, outlineIndex };
  });

  const toc = blocksWithNumbering
    .filter((b) => b.type === "section")
    .map((b) => ({
      id: b.id,
      title: b.content.text || "Untitled Section",
      outlineIndex: b.outlineIndex,
    }));

  const handleBlockChange = (id: string, content: any) => {
    setBlocks(blocks.map((b) => (b.id === id ? { ...b, content } : b)));

    // Check for slash menu trigger
    const block = blocks.find((b) => b.id === id);
    if (block?.type === "text" && content.text === "/") {
      const el = document.getElementById(`block-${id}`);
      if (el && containerRef.current) {
        const rect = el.getBoundingClientRect();
        const containerRect = containerRef.current.getBoundingClientRect();
        setSlashMenuState({
          opened: true,
          x: rect.left - containerRect.left,
          y: rect.bottom - containerRect.top,
          blockId: id,
        });
      }
    } else if (slashMenuState.opened) {
      setSlashMenuState({ ...slashMenuState, opened: false });
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<any>, id: string) => {
    const idx = blocks.findIndex((b) => b.id === id);

    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      // If slash menu is open, don't create new block, let slash menu handle it or close
      if (slashMenuState.opened) return;

      const newBlock: Block = { id: uuidv4(), type: "text", content: { text: "" } };
      const newBlocks = [...blocks];
      newBlocks.splice(idx + 1, 0, newBlock);
      setBlocks(newBlocks);
      setFocusedBlockId(newBlock.id);
    } else if (e.key === "Backspace") {
      const block = blocks[idx];
      const isEmpty =
        (block.type === "text" && block.content.text === "") ||
        (block.type === "section" && block.content.text === "");

      if (isEmpty) {
        e.preventDefault();
        if (idx > 0) {
          const newBlocks = blocks.filter((b) => b.id !== id);
          setBlocks(newBlocks);
          setFocusedBlockId(newBlocks[idx - 1].id);
          setSlashMenuState({ ...slashMenuState, opened: false });
        }
      }
    } else if (e.key === "ArrowUp" && idx > 0) {
      setFocusedBlockId(blocks[idx - 1].id);
    } else if (e.key === "ArrowDown" && idx < blocks.length - 1) {
      setFocusedBlockId(blocks[idx + 1].id);
    }
  };

  const handleSlashSelect = (type: BlockType) => {
    if (!slashMenuState.blockId) return;

    const newBlocks = blocks.map((b) => {
      if (b.id === slashMenuState.blockId) {
        return { ...b, type, content: {} };
      }
      return b;
    });

    setBlocks(newBlocks);
    setSlashMenuState({ opened: false, x: 0, y: 0, blockId: null });
    setFocusedBlockId(slashMenuState.blockId);

    // Auto focus the changed block after render cycle
    setTimeout(() => {
      const el = document.getElementById(`block-${slashMenuState.blockId}`);
      if (el) el.focus();
    }, 50);
  };

  // Auto focus blocks when focusedBlockId changes
  useEffect(() => {
    if (focusedBlockId) {
      const el = document.getElementById(`block-${focusedBlockId}`);
      if (el) el.focus();
    }
  }, [focusedBlockId]);

  // Mantine Popover handles outside clicks via the onClose callback,
  // so we don't need a manual document click listener (which was interfering with portal clicks).

  return (
    <div style={{ display: "flex", gap: 24, alignItems: "flex-start" }}>
      {/* Table of Contents Sidebar */}
      <div style={{ width: 250, position: "sticky", top: 20 }}>
        <Text fw={600} mb="md" size="sm" tt="uppercase" c="dimmed">
          Contents
        </Text>
        {toc.map((item) => (
          <Text
            key={item.id}
            size="sm"
            mb={4}
            style={{
              cursor: "pointer",
              transition: "color 0.2s",
              "&:hover": { color: "var(--mantine-color-blue-6)" },
            }}
            onClick={() => {
              const el = document.getElementById(`block-${item.id}`);
              if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
            }}
          >
            <span style={{ color: "var(--mantine-color-teal-6)", marginRight: 8, fontWeight: 600 }}>
              {item.outlineIndex}
            </span>
            {item.title}
          </Text>
        ))}
      </div>

      {/* Main Editor Area */}
      <Box ref={containerRef} style={{ flex: 1, position: "relative" }}>
        <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
          <SortableContext items={blocks.map((b) => b.id)} strategy={verticalListSortingStrategy}>
            {blocksWithNumbering.map((block, idx) => (
              <SortableBlockItem
                key={block.id}
                id={block.id}
                focused={focusedBlockId === block.id}
                onClick={() => setFocusedBlockId(block.id)}
                onInsertBlock={() => {
                  const newBlock: Block = { id: uuidv4(), type: "text", content: { text: "" } };
                  const newBlocks = [...blocks];
                  newBlocks.splice(idx, 0, newBlock);
                  setBlocks(newBlocks);
                  setFocusedBlockId(newBlock.id);
                }}
              >
                <BlockRenderer
                  block={block}
                  outlineIndex={block.outlineIndex}
                  onChange={handleBlockChange}
                  onKeyDown={handleKeyDown}
                  autoFocus={focusedBlockId === block.id}
                />
              </SortableBlockItem>
            ))}
          </SortableContext>
        </DndContext>

        <SlashMenu
          opened={slashMenuState.opened}
          x={slashMenuState.x}
          y={slashMenuState.y}
          onSelect={handleSlashSelect}
          onClose={() => setSlashMenuState({ ...slashMenuState, opened: false })}
        />
      </Box>
    </div>
  );
}

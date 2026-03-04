/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useRef } from "react";
import { UnstyledButton, Box } from "@mantine/core";
import type { Block } from "@/types/editor";

interface EmptyBlockProps {
  block: Block;
  autoFocus?: boolean;
  mode?: "edit" | "preview";
  onSlashMenuTrigger: (x: number, y: number, blockId: string) => void;
  onKeyDown: (e: React.KeyboardEvent<any>, blockId: string) => void;
}

export function EmptyBlock({
  block,
  autoFocus,
  mode = "edit",
  onSlashMenuTrigger,
  onKeyDown,
}: EmptyBlockProps) {
  const ref = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (autoFocus && mode === "edit" && ref.current) {
      ref.current.focus();
    }
  }, [autoFocus, mode]);

  if (mode === "preview") {
    return null;
  }

  const triggerSlash = () => {
    if (ref.current) {
      const rect = ref.current.getBoundingClientRect();
      const containerRect =
        ref.current.closest(".mantine-Box-root")?.getBoundingClientRect() || rect;
      // Calculate position relative to container
      const x = rect.left - (containerRect.left || 0);
      const y = rect.bottom - (containerRect.top || 0);
      onSlashMenuTrigger(x, y, block.id);
    }
  };

  return (
    <UnstyledButton
      ref={ref}
      id={`block-${block.id}`}
      onClick={triggerSlash}
      onKeyDown={(e) => {
        if (e.key === "/") {
          e.preventDefault();
          triggerSlash();
        } else {
          onKeyDown(e, block.id);
        }
      }}
      style={{
        width: "100%",
        padding: "8px 12px",
        borderRadius: "8px",
        backgroundColor: "transparent",
        color: "var(--mantine-color-gray-5)",
        outline: "none",
        cursor: "pointer",
        border: "none",
        textAlign: "left",
      }}
    >
      <Box style={{ height: 20 }} />
    </UnstyledButton>
  );
}

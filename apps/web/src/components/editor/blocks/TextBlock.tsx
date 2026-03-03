/* eslint-disable @typescript-eslint/no-explicit-any */
import TextareaAutosize from "react-textarea-autosize";
import type { Block } from "@/types/editor";

interface TextBlockProps {
  block: Block;
  autoFocus?: boolean;
  onChange: (id: string, content: any) => void;
  onKeyDown: (e: React.KeyboardEvent<HTMLTextAreaElement>, blockId: string) => void;
}

export function TextBlock({ block, autoFocus, onChange, onKeyDown }: TextBlockProps) {
  return (
    <TextareaAutosize
      id={`block-${block.id}`}
      value={block.content.text || ""}
      onChange={(e) => onChange(block.id, { ...block.content, text: e.target.value })}
      onKeyDown={(e) => onKeyDown(e, block.id)}
      autoFocus={autoFocus}
      placeholder="Type '/' for commands"
      style={{
        width: "100%",
        resize: "none",
        border: "none",
        outline: "none",
        backgroundColor: "transparent",
        fontSize: "16px",
        lineHeight: "1.5",
        padding: "4px 0",
        color: "var(--mantine-color-text)",
        fontFamily: "inherit",
      }}
    />
  );
}

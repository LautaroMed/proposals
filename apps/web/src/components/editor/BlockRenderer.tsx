/* eslint-disable @typescript-eslint/no-explicit-any */
import type { Block } from "@/types/editor";
import { TextBlock } from "./blocks/TextBlock";
import { EmptyBlock } from "./blocks/EmptyBlock";
import { SectionBlock } from "./blocks/SectionBlock";
import { NumberBlock } from "./blocks/NumberBlock";
import { SingleOptionBlock } from "./blocks/SingleOptionBlock";
import { MultipleOptionBlock } from "./blocks/MultipleOptionBlock";
import { TableBlock } from "./blocks/TableBlock";

interface BlockRendererProps {
  block: Block;
  autoFocus?: boolean;
  outlineIndex?: string;
  mode?: "edit" | "preview";
  onChange: (id: string, content: any) => void;
  onKeyDown: (e: React.KeyboardEvent<any>, blockId: string) => void;
  onSlashMenuTrigger?: (x: number, y: number, blockId: string) => void;
}

export function BlockRenderer({
  block,
  autoFocus,
  outlineIndex,
  mode = "edit",
  onChange,
  onKeyDown,
  onSlashMenuTrigger,
}: BlockRendererProps) {
  switch (block.type) {
    case "empty":
      return (
        <EmptyBlock
          block={block}
          autoFocus={autoFocus}
          mode={mode}
          onKeyDown={onKeyDown}
          onSlashMenuTrigger={onSlashMenuTrigger || (() => {})}
        />
      );
    case "text":
      return (
        <TextBlock
          block={block}
          autoFocus={autoFocus}
          mode={mode}
          onChange={onChange}
          onKeyDown={onKeyDown}
        />
      );
    case "section":
      return (
        <SectionBlock
          block={block}
          autoFocus={autoFocus}
          outlineIndex={outlineIndex}
          mode={mode}
          onChange={onChange}
          onKeyDown={onKeyDown}
        />
      );
    case "number":
      return (
        <NumberBlock
          block={block}
          autoFocus={autoFocus}
          outlineIndex={outlineIndex}
          mode={mode}
          onChange={onChange}
          onKeyDown={onKeyDown}
        />
      );
    case "single_option":
      return (
        <SingleOptionBlock
          block={block}
          autoFocus={autoFocus}
          outlineIndex={outlineIndex}
          mode={mode}
          onChange={onChange}
          onKeyDown={onKeyDown}
        />
      );
    case "multiple_option":
      return (
        <MultipleOptionBlock
          block={block}
          autoFocus={autoFocus}
          outlineIndex={outlineIndex}
          mode={mode}
          onChange={onChange}
          onKeyDown={onKeyDown}
        />
      );
    case "table":
      return (
        <TableBlock
          block={block}
          autoFocus={autoFocus}
          outlineIndex={outlineIndex}
          mode={mode}
          onChange={onChange}
          onKeyDown={onKeyDown}
        />
      );
    default:
      return <div>Unknown block type</div>;
  }
}

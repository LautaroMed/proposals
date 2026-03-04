/* eslint-disable @typescript-eslint/no-explicit-any */
export type BlockType =
  | "empty"
  | "section"
  | "text"
  | "number"
  | "single_option"
  | "multiple_option"
  | "table";

export interface Block {
  id: string;
  type: BlockType;
  content: any;
  metadata?: any;
}

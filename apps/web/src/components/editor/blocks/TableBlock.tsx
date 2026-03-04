/* eslint-disable @typescript-eslint/no-explicit-any */
import { Box, TextInput, Button, Group, Text } from "@mantine/core";
import { IconPlus } from "@tabler/icons-react";
import { DataGrid } from "react-data-grid";
import "react-data-grid/lib/styles.css";
import type { Block } from "@/types/editor";

interface TableBlockProps {
  block: Block;
  autoFocus?: boolean;
  outlineIndex?: string;
  mode?: "edit" | "preview";
  onChange: (id: string, content: any) => void;
  onKeyDown: (e: React.KeyboardEvent<HTMLInputElement>, blockId: string) => void;
}

export function TableBlock({
  block,
  autoFocus,
  outlineIndex,
  mode = "edit",
  onChange,
  onKeyDown,
}: TableBlockProps) {
  const prompt = block.content.prompt || "";

  // Default 3x3 array of empty strings if no rows exist
  const rows = block.content.rows || [
    { id: 1, col1: "", col2: "", col3: "" },
    { id: 2, col1: "", col2: "", col3: "" },
    { id: 3, col1: "", col2: "", col3: "" },
  ];

  const columns = block.content.columns || [
    { key: "col1", name: "Column 1", editable: true },
    { key: "col2", name: "Column 2", editable: true },
    { key: "col3", name: "Column 3", editable: true },
  ];

  const handleRowsChange = (newRows: any[]) => {
    onChange(block.id, { ...block.content, rows: newRows });
  };

  const addRow = () => {
    const newRowId = rows.length > 0 ? Math.max(...rows.map((r: any) => r.id)) + 1 : 1;
    const newRow: any = { id: newRowId };
    columns.forEach((c: any) => {
      newRow[c.key] = "";
    });
    onChange(block.id, { ...block.content, rows: [...rows, newRow] });
  };

  const addColumn = () => {
    const newColKey = `col${columns.length + 1}`;
    const newCol = { key: newColKey, name: `Column ${columns.length + 1}` };

    const newRows = rows.map((r: any) => ({ ...r, [newColKey]: "" }));

    onChange(block.id, {
      ...block.content,
      columns: [...columns, newCol],
      rows: newRows,
    });
  };

  const handleColumnNameChange = (key: string, newName: string) => {
    const newColumns = columns.map((c: any) => (c.key === key ? { ...c, name: newName } : c));
    onChange(block.id, { ...block.content, columns: newColumns, rows });
  };

  return (
    <Box py="xs" pl="sm">
      <Group wrap="nowrap" align="center" gap="xs" mb={8}>
        {outlineIndex && <Text fw={600}>{outlineIndex}</Text>}
        <TextInput
          id={`block-${block.id}`}
          variant="unstyled"
          placeholder={mode === "edit" ? "Table Title/Prompt..." : ""}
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

      <div
        style={{
          padding: "4px 0",
          border: "1px solid var(--mantine-color-gray-3)",
          borderRadius: "4px",
        }}
      >
        <DataGrid
          columns={columns.map((c: any) => ({
            ...c,
            editable: mode === "edit",
            renderHeaderCell:
              mode === "edit"
                ? () => (
                    <input
                      value={c.name}
                      onChange={(e) => handleColumnNameChange(c.key, e.target.value)}
                      style={{
                        width: "100%",
                        border: "none",
                        background: "transparent",
                        fontWeight: 600,
                        fontSize: 14,
                        outline: "none",
                      }}
                    />
                  )
                : undefined,
          }))}
          rows={rows}
          onRowsChange={mode === "edit" ? handleRowsChange : undefined}
          className="rdg-light"
          style={{ minHeight: 150, border: "none" }}
        />
      </div>

      {mode === "edit" && (
        <Group gap="xs" mt="sm">
          <Button
            size="compact-xs"
            variant="light"
            leftSection={<IconPlus size={12} />}
            onClick={addRow}
          >
            Add Row
          </Button>
          <Button
            size="compact-xs"
            variant="light"
            leftSection={<IconPlus size={12} />}
            onClick={addColumn}
          >
            Add Column
          </Button>
        </Group>
      )}
    </Box>
  );
}

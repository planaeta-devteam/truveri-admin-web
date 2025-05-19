import { TableColumnsType } from "@/types/table";
import { UniqueIdentifier } from "@dnd-kit/core";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { useRef } from "react";

interface Props<T> {
  id: number | string;
  onRowClick?: (row: T, index: number) => void;
  fixedRowCount?: number;
  rowHeight: number;
  row: T;
  rowIndex: number;
  columns: TableColumnsType<T>[];
  tdPadding?: string;
}
const RowItem = <T,>({
  id,
  onRowClick,
  fixedRowCount,
  rowHeight,
  row,
  rowIndex,
  columns,
  tdPadding,
}: Props<T>) => {
  const isDraggingRef = useRef(false);
  const {
    attributes,
    listeners,
    setNodeRef,
    setActivatorNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id });

  const style: React.CSSProperties = {
    transform: CSS.Transform.toString(transform),
    transition,
    position: isDragging ? "relative" : "inherit",
    zIndex: isDragging ? 1000 : 0,
    backdropFilter: isDragging ? "blur(2px)" : undefined,
    opacity: isDragging ? 0.5 : 1,
    // backgroundColor: isDragging ? "#ffffff5e" : "inherit",
    boxShadow: isDragging ? "0 0 7px rgb(228, 228, 228)" : undefined,
  };

  return (
    <tr
      ref={setNodeRef}
      style={{
        ...style,
        cursor: onRowClick ? "pointer" : undefined,
        ...(fixedRowCount && rowHeight ? { height: `${rowHeight}px` } : {}),
      }}
      onMouseDown={() => {
        isDraggingRef.current = false;
      }}
      onMouseMove={() => {
        isDraggingRef.current = true;
      }}
      onClick={() => {
        if (isDraggingRef.current) return;
        onRowClick?.(row, rowIndex);
      }}
    >
      {columns.map((column, index) => {
        const cellContent =
          row[column.key] !== undefined && row[column.key] !== null
            ? column.render
              ? column.render(row, rowIndex)
              : (row[column.key] as React.ReactNode)
            : "-";

        if (index === 0) {
          //순서 변경 드래깅 타겟
          return (
            <td
              key={index}
              style={{
                width: column.width || "auto",
                padding: tdPadding,
              }}
              ref={setActivatorNodeRef}
              {...attributes}
              {...listeners}
            >
              {cellContent}
            </td>
          );
        } else {
          return (
            <td
              key={index}
              style={{ width: column.width || "auto", padding: tdPadding }}
            >
              {cellContent}
            </td>
          );
        }
      })}
    </tr>
  );
};

export default RowItem;

"use client";

import React, { useEffect, useId, useState } from "react";
import S from "./styles.module.scss";
import { TableColumnsType } from "@/types/table";
import {
  DndContext,
  DragEndEvent,
  KeyboardSensor,
  PointerSensor,
  closestCenter,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import {
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import RowItem from "./rowItem";

interface Identifiable {
  id: string | number;
}

interface TableProps<T extends Identifiable> {
  columns: TableColumnsType<T>[];
  data: T[];
  fixedRowCount?: number;
  height?: string;
  onRowClick?: (row: T, index: number) => void;
  noData?: React.ReactNode;
  isLoading?: boolean;
  tdPadding?: string;
  handleDragEnd: (event: DragEndEvent) => void;
}

const DndTable = <T extends Identifiable>({
  columns,
  data,
  fixedRowCount,
  height,
  onRowClick,
  noData,
  isLoading,
  tdPadding,
  handleDragEnd,
}: TableProps<T>) => {
  const id = useId();
  const [rowHeight, setRowHeight] = useState<number>(0);

  useEffect(() => {
    if (height && fixedRowCount) {
      const numericHeight = parseFloat(height);
      if (!isNaN(numericHeight) && fixedRowCount > 0) {
        setRowHeight((numericHeight - 50) / fixedRowCount);
      }
    }
  }, [height, fixedRowCount]);

  const emptyRowCount = Math.max(0, (fixedRowCount || 0) - data.length);

  const renderCell = (
    row: T,
    column: TableColumnsType<T>,
    rowIndex: number
  ) => {
    const cellContent =
      row[column.key] !== undefined && row[column.key] !== null
        ? column.render
          ? column.render(row, rowIndex)
          : (row[column.key] as React.ReactNode)
        : "-";

    return (
      <td
        key={String(column.key)}
        style={{ width: column.width || "auto", padding: tdPadding }}
      >
        {cellContent}
      </td>
    );
  };

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const renderEmptyRow = (key: string | number) => (
    <tr
      key={key}
      className={S["no-data"]}
      style={fixedRowCount ? { height: `${rowHeight}px` } : {}}
    >
      {columns.map((column) => (
        <td
          key={String(column.key)}
          style={{ width: column.width || "auto", border: "none" }}
        >
          &nbsp;
        </td>
      ))}
    </tr>
  );

  const renderNoDataRow = () => (
    <tr
      className={S["no-data"]}
      style={{
        height:
          rowHeight && fixedRowCount
            ? `${rowHeight * fixedRowCount}px`
            : "auto",
      }}
    >
      <td colSpan={columns.length}>
        {isLoading ? "로딩중..." : noData || "데이터가 없습니다."}
      </td>
    </tr>
  );

  return (
    <div
      className={`${S["table-container"]} ${
        !data.length ? S["no-data-container"] : ""
      }`}
    >
      <DndContext
        id={id}
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragEnd={handleDragEnd}
      >
        <table className={S["table"]} style={{ height }}>
          <thead className={S["thead"]}>
            <tr>
              {columns.map((column, index) => (
                <td
                  key={index}
                  style={{ width: column.width || "auto" }}
                  className={S[`${column.textAlign}`]}
                >
                  {column.header}
                </td>
              ))}
            </tr>
          </thead>
          <tbody className={S["tbody"]}>
            <SortableContext
              items={data.map((d) => d.id)}
              strategy={verticalListSortingStrategy}
            >
              {!data?.length
                ? renderNoDataRow()
                : data?.map((row, rowIndex) => (
                    <RowItem
                      key={row.id}
                      id={row.id}
                      {...{
                        onRowClick,
                        fixedRowCount,
                        rowHeight,
                        row,
                        rowIndex,
                        columns,
                        tdPadding,
                      }}
                    />
                  ))}
              {data?.length > 0 &&
                Array.from({ length: emptyRowCount }, (_, index) =>
                  renderEmptyRow(`empty-${index}`)
                )}
            </SortableContext>
          </tbody>
        </table>
      </DndContext>
    </div>
  );
};

export default DndTable;

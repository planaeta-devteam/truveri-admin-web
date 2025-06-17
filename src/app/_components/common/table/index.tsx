"use client";

import React, { useEffect, useRef, useState } from "react";
import S from "./styles.module.scss";
import { TableColumnsType } from "@/types/table";

interface TableProps<T> {
  columns: TableColumnsType<T>[];
  data: T[];
  fixedRowCount?: number;
  height?: string;
  onRowClick?: (row: T, index: number) => void;
  noDataText?: string;
  noDataHeight?: string;
  isLoading?: boolean;
  tdPadding?: string;
}

const Table = <T,>({
  columns,
  data,
  fixedRowCount,
  height,
  onRowClick,
  noDataText,
  noDataHeight,
  isLoading,
  tdPadding,
}: TableProps<T>) => {
  const isDraggingRef = useRef(false);
  const [rowHeight, setRowHeight] = useState<number>();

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
      row[column.key] === undefined ||
      row[column.key] === null ||
      row[column.key] === ""
        ? column.customEmptyValue || "-"
        : column.render
        ? column.render(row, rowIndex)
        : (row[column.key] as React.ReactNode);

    return (
      <td
        key={String(column.key)}
        style={{ width: column.width || "auto", padding: tdPadding }}
      >
        {cellContent}
      </td>
    );
  };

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
          noDataHeight ||
          height ||
          (rowHeight && fixedRowCount
            ? `${rowHeight * fixedRowCount}px`
            : "auto"),
      }}
    >
      <td colSpan={columns.length}>
        {isLoading ? "로딩중..." : noDataText || "데이터가 없습니다."}
      </td>
    </tr>
  );

  return (
    <div
      className={`${S["table-container"]} ${
        !data.length ? S["no-data-container"] : ""
      }`}
    >
      <table className={S["table"]} style={{ height }}>
        <thead className={S["thead"]}>
          <tr>
            {columns.map((column) => (
              <td
                key={String(column.key)}
                style={{ width: column.width || "auto" }}
                className={S[`${column.textAlign}`]}
              >
                {column.header}
              </td>
            ))}
          </tr>
        </thead>
        <tbody className={S["tbody"]}>
          {!data?.length ? (
            renderNoDataRow()
          ) : (
            <>
              {data?.map((row, rowIndex) => (
                <tr
                  key={rowIndex}
                  className={onRowClick ? S["clickable"] : ""}
                  style={{
                    ...(fixedRowCount && rowHeight
                      ? { height: `${rowHeight}px` }
                      : {}),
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
                  {columns.map((column) => renderCell(row, column, rowIndex))}
                </tr>
              ))}
            </>
          )}
          {data?.length > 0 &&
            Array.from({ length: emptyRowCount }, (_, index) =>
              renderEmptyRow(`empty-${index}`)
            )}
        </tbody>
      </table>
    </div>
  );
};

export default Table;

"use client";

import React, { forwardRef, useState, useRef, useEffect } from "react";
import S from "./styles.module.scss";
import { SelectboxArrowIcon } from "@icons/index";

interface SelectBoxProps<T> {
  options: T[];
  onChange: (selected: T) => void;
  selected?: T;
  labelKey?: keyof T;
  valueKey?: keyof T;
  isDisabled?: boolean;
  placeholder?: string;
  isError?: boolean;
  width?: string;
  customContainerClassName?: string;
  customOptionClassName?: string;
  readonly?: boolean;
}

const SelectBox = forwardRef(
  <T extends Record<string, any>>(
    {
      options,
      onChange,
      selected,
      labelKey = "name",
      valueKey = "id",
      isDisabled = false,
      placeholder = "선택해 주세요",
      isError,
      width,
      customContainerClassName,
      customOptionClassName,
      readonly,
    }: SelectBoxProps<T>,
    ref: React.Ref<HTMLInputElement>
  ) => {
    const [isOpen, setIsOpen] = useState(false);
    const [openUpward, setOpenUpward] = useState(false);
    const containerRef = useRef<HTMLDivElement>(null);

    const getLabel = (item: T) => String(item[labelKey]);
    const getValue = (item: T) => item[valueKey];
    const isOptionDisabled = (item: T) => item.disabled === true;

    const selectedLabel = selected ? getLabel(selected) : "";

    const handleSelect = (item: T) => {
      if (isDisabled || isOptionDisabled(item)) return;
      onChange(item);
      setIsOpen(false);
    };

    const toggleOpen = (optionCount: number) => {
      if (!containerRef.current) return;

      const rect = containerRef.current.getBoundingClientRect();
      const viewportHeight = window.innerHeight;
      const optionHeight = 40 * (3 <= optionCount ? 3 : optionCount) + 24; // 옵션 최대 높이

      const spaceBelow = viewportHeight - rect.bottom;
      const spaceAbove = rect.top;

      if (spaceBelow < optionHeight && spaceAbove > optionHeight) {
        setOpenUpward(true);
      } else {
        setOpenUpward(false);
      }

      setIsOpen((prev) => !prev);
    };

    const noActive = isDisabled || readonly;

    return (
      <div className={S["select"]} style={{ width }} ref={containerRef}>
        <div
          className={`${S["select-target"]} ${customContainerClassName ?? ""}  
          ${isError ? S["error"] : isOpen ? S["open"] : ""} 
           ${readonly ? S["readonly"] : ""}
          ${isDisabled ? S["disabled"] : ""}`}
          onClick={(e) => {
            if (noActive) return;
            e.preventDefault();
            toggleOpen(options.length);
          }}
        >
          <input
            type="text"
            className={`${S["select-target-value"]} ${
              !selected ? S["placeholder"] : ""
            }`}
            readOnly
            disabled={isDisabled}
            value={selectedLabel}
            placeholder={placeholder}
            ref={ref}
            onKeyDown={(e) => {
              if (e.key === "Enter") e.preventDefault();
            }}
          />

          {!noActive && (
            <SelectboxArrowIcon
              width={20}
              height={20}
              className={`${S["select-target-arrow"]} ${isOpen ? S.open : ""}`}
            />
          )}
        </div>

        {isOpen && (
          <>
            <ul
              className={`${S["option"]} ${isOpen ? S.open : ""} ${
                openUpward ? S.up : ""
              } ${customOptionClassName ?? ""}`}
            >
              {options.map((item) => {
                const isSelected =
                  selected && getValue(selected) === getValue(item);
                return (
                  <li
                    key={String(getValue(item))}
                    className={`${S["option-item"]} 
                      ${isSelected ? S["selected"] : ""} 
                      ${isOptionDisabled(item) ? S["disabled"] : ""}`}
                    data-id={String(getValue(item))}
                    onClick={(e) => {
                      e.preventDefault();
                      handleSelect(item);
                    }}
                  >
                    <span>{getLabel(item)}</span>
                  </li>
                );
              })}
            </ul>

            <div className={S.dimm} onClick={() => setIsOpen(false)} />
          </>
        )}
      </div>
    );
  }
);

SelectBox.displayName = "SelectBox";
export default SelectBox;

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
  selfValue?: React.ReactNode;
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
      selfValue,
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

    const isSelf = !!selfValue && selected?.id === "self";

    return (
      <div className={S["select"]} style={{ width }} ref={containerRef}>
        <div
          className={`${S["select-target"]} ${customContainerClassName ?? ""}  
          ${isError ? S["error"] : isOpen ? S["open"] : ""} 
           ${readonly ? S["readonly"] : ""}
          ${isDisabled ? S["disabled"] : ""}`}
          onClick={(e) => {
            if (noActive || isSelf) return;
            e.preventDefault();
            toggleOpen(options.length);
          }}
        >
          {isSelf ? (
            selfValue
          ) : (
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
          )}

          {!noActive && (
            <button
              className={S["select-target-arrow"]}
              type="button"
              onClick={(e) => {
                if (!isSelf) return;
                e.preventDefault();
                toggleOpen(options.length);
              }}
            >
              <SelectboxArrowIcon
                width={20}
                height={20}
                className={isOpen ? S["open"] : ""}
              />
            </button>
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

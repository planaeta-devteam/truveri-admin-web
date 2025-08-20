"use client";

import {
  BaseInputProps,
  CalendarInputProps,
  RadioInputProps,
  TextareaProps,
} from "@/types/props";
import S from "./styles.module.scss";
import { forwardRef, useRef } from "react";
import Calendar from "../calender";
import { CloseIcon, FileIcon, UploadIcon } from "@icons/index";
import Dnd from "../dnd";
import { checkFileSize, isAcceptedImage } from "@/utils/handler";
import { formatNumber } from "@/utils/format";

export const TextInput = forwardRef<HTMLInputElement, BaseInputProps>(
  (
    {
      value,
      onChange,
      onBlur,
      error,
      label,
      customClass,
      disabled,
      icon,
      onlyNumber,
      right,
      thousand,
      ...rest
    },
    ref
  ) => {
    const inputRef = useRef<HTMLInputElement | null>(null);
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const raw = e.target.value;

      // 🔹 일반 텍스트 입력일 경우
      if (!onlyNumber) {
        onChange(raw);
        return;
      }

      // 🔹 숫자 전용 처리
      const caret = e.target.selectionStart || 0;
      const numeric = raw.replace(/[^0-9]/g, "");
      onChange(numeric);

      if (!thousand) return; // 쉼표 포맷을 안 쓸 경우 커서 보정 생략

      // 다음 렌더링 후 커서 복구
      requestAnimationFrame(() => {
        if (inputRef.current) {
          const formatted = new Intl.NumberFormat().format(Number(numeric));

          // 이전 커서 위치 기반 offset 조정
          const leftChars = raw.slice(0, caret).replace(/[^0-9]/g, "").length;
          let pos = 0;
          let digitsSeen = 0;

          for (let i = 0; i < formatted.length; i++) {
            if (/\d/.test(formatted[i])) digitsSeen++;
            if (digitsSeen === leftChars) {
              pos = i + 1;
              break;
            }
          }

          inputRef.current.setSelectionRange(pos, pos);
        }
      });
    };
    return (
      <div className={`${S["textWrap"]} ${customClass}`}>
        {label && <label>{label}</label>}
        <div
          className={`${S["input"]} ${rest.readOnly ? S["readOnly"] : ""} ${
            disabled ? S["disabled"] : ""
          } ${error ? S["error"] : ""}`}
        >
          <input
            ref={(el) => {
              inputRef.current = el;
              if (typeof ref === "function") ref(el);
              else if (ref)
                (
                  ref as React.MutableRefObject<HTMLInputElement | null>
                ).current = el;
            }}
            value={
              onlyNumber
                ? thousand && value
                  ? value === "0"
                    ? ""
                    : new Intl.NumberFormat().format(Number(value))
                  : value
                : value
            }
            onKeyDown={(e) => {
              if (!onlyNumber) return;

              const allowedKeys = [
                "Backspace",
                "Tab",
                "ArrowLeft",
                "ArrowRight",
                "Delete",
              ];

              const isNumberKey = /^[0-9]$/.test(e.key);

              if (!isNumberKey && !allowedKeys.includes(e.key)) {
                e.preventDefault();
              }
            }}
            onChange={handleChange}
            onBlur={onBlur}
            disabled={disabled}
            {...rest}
            style={{ textAlign: right ? "right" : "left" }}
            className={S["defaultInput"]}
          />
          {icon && <div className={S["icon"]}>{icon}</div>}
        </div>
      </div>
    );
  }
);

export const TextAreaInput = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ onChange, error, label, customClass, viewCount, ...rest }, ref) => {
    const inputRef = useRef<HTMLTextAreaElement | null>(null);

    return (
      <div className={customClass}>
        {label && <label>{label}</label>}
        <textarea
          ref={(el) => {
            inputRef.current = el;
            if (typeof ref === "function") ref(el);
            else if (ref)
              (
                ref as React.MutableRefObject<HTMLTextAreaElement | null>
              ).current = el;
          }}
          className={S["textarea"]}
          onChange={(e) => onChange(e.target.value)}
          disabled={rest.readOnly}
          {...rest}
        />
        {error && <span style={{ color: "red" }}>{error}</span>}
        {viewCount && (
          <div className={S["length"]}>
            {formatNumber(rest.value?.length || 0)} /{" "}
            {formatNumber(rest.maxLength || 0)}
          </div>
        )}
      </div>
    );
  }
);

export const RadioBtn = forwardRef<HTMLInputElement, RadioInputProps>(
  ({ id, label, selected, value, name, onChange, ...rest }, ref) => (
    <div
      className={`${S["radioWrap"]} ${rest.readOnly ? S["readOnly"] : ""} ${
        rest.disabled ? S["disabled"] : ""
      }`}
    >
      <input
        type="radio"
        ref={ref}
        id={id}
        value={value}
        checked={selected === value}
        onChange={(e) => {
          if (rest.readOnly) return;
          onChange(e.target.value);
        }}
        {...rest}
      />
      <label htmlFor={id} className={S["label"]}>
        {label}
      </label>
    </div>
  )
);

export const CalenderInput = forwardRef<
  HTMLInputElement,
  CalendarInputProps<Date | null>
>(
  (
    {
      value,
      onChange,
      error,
      startDate,
      endDate,
      disabled,
      readOnly,
      placeholder,
    },
    ref
  ) => (
    <Calendar
      date={value}
      minDate={startDate}
      maxDate={endDate}
      setDate={(v) => onChange(v)}
      error={!!error}
      disabled={disabled}
      readOnly={readOnly}
      placeholder={placeholder}
    />
  )
);

export const FileInput = forwardRef<
  HTMLInputElement,
  BaseInputProps<File[] | File | string | null>
>(
  (
    {
      onChange,
      onBlur,
      onDelete,
      error,
      multiple,
      placeholder,
      label,
      value,
      id,
      accept,
      readOnly,
      ...rest
    },
    ref
  ) => {
    const handleChange = (files: File[]) => {
      const filterFiles = files.filter((file) => {
        if (!isAcceptedImage(file)) return true;
        const passedSize = checkFileSize(file.size, 100);
        return passedSize;
      });
      if (!filterFiles.length) return;

      onChange(multiple ? filterFiles : filterFiles[0]);
    };

    const isFile =
      typeof window !== "undefined" &&
      typeof File !== "undefined" &&
      value instanceof File;

    const fileLabel = isFile
      ? value.name
      : typeof value === "string"
      ? value
      : "";
    return (
      <Dnd
        accept={accept}
        customClass={`${S["fileWrap"]} ${value ? S["active"] : ""} ${
          readOnly ? S["readOnly"] : ""
        } ${!value ? S["placeholder"] : ""} ${error ? S["error"] : ""}`}
        handleFiles={handleChange}
        readonly={readOnly}
      >
        {value ? (
          <div className={S["preview"]}>
            <p>
              <FileIcon />
              {fileLabel}
            </p>
            {onDelete && (
              <button
                type="button"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  onDelete();
                }}
              >
                <CloseIcon width={18} height={18} />
              </button>
            )}
          </div>
        ) : (
          <div className={S["empty"]}>
            <UploadIcon width={24} height={24} />
            <span>{placeholder || "파일업로드"}</span>
          </div>
        )}
      </Dnd>
    );
  }
);

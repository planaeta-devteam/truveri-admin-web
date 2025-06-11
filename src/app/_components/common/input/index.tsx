import {
  BaseInputProps,
  CalendarInputProps,
  RadioInputProps,
  TextareaProps,
} from "@/types/props";
import S from "./styles.module.scss";
import { forwardRef, useRef } from "react";
import Calendar from "../calender";
import { UploadIcon } from "@icons/index";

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
      ...rest
    },
    ref
  ) => (
    <div className={`${S["textWrap"]} ${customClass}`}>
      {label && <label>{label}</label>}
      <div
        className={`${S["input"]} ${rest.readOnly ? S["readOnly"] : ""} ${
          disabled ? S["disabled"] : ""
        } ${error ? S["error"] : ""}`}
      >
        <input
          ref={ref}
          value={value as any}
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
          onChange={(e) => {
            const value = e.target.value;
            if (onlyNumber) {
              const numeric = value.replace(/[^0-9]/g, "");

              onChange(numeric);
            } else {
              onChange(value);
            }
          }}
          onBlur={onBlur}
          disabled={disabled}
          {...rest}
          className={S["defaultInput"]}
        />
        {icon && <div className={S["icon"]}>{icon}</div>}
      </div>
    </div>
  )
);

export const TextAreaInput = ({
  value,
  onChange,
  onBlur,
  error,
  label,
  customClass,
  readOnly,
}: TextareaProps) => (
  <div className={customClass}>
    {label && <label>{label}</label>}
    <textarea
      className={S["textarea"]}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      onBlur={onBlur}
      disabled={readOnly}
      readOnly={readOnly}
    />
    {error && <span style={{ color: "red" }}>{error}</span>}
  </div>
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
      ref={ref}
    />
  )
);

export const FileInput = forwardRef<
  HTMLInputElement,
  BaseInputProps<File | string | null>
>(({ onChange, onBlur, error, label, value, id, ...rest }, ref) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) {
      onChange(e.target.files[0]);
      e.target.value = "";
    }
  };

  const isFile = value instanceof File;
  return (
    <label
      htmlFor={id}
      className={`${S["fileWrap"]} ${value ? S["active"] : ""} ${
        rest.readOnly ? S["readOnly"] : ""
      } ${!value ? S["placeholder"] : ""} ${error ? S["error"] : ""}`}
      style={{ cursor: rest.readOnly || rest.readOnly ? "default" : "pointer" }}
    >
      {isFile
        ? value?.name
        : value || (
            <>
              <UploadIcon />
              <span>파일업로드</span>
            </>
          )}
      <input
        type="file"
        id={id}
        onChange={handleChange}
        onBlur={onBlur}
        style={{
          display: "none",
        }}
        disabled={rest.readOnly}
        {...rest}
      />
    </label>
  );
});

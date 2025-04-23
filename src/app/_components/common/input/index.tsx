import {
  BaseInputProps,
  CalendarInputProps,
  RadioInputProps,
  TextareaProps,
} from "@/types/props";
import S from "./styles.module.scss";
import { forwardRef, useRef } from "react";
import Calendar from "../calender";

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
      ...rest
    },
    ref
  ) => (
    <div className={S["textWrap"]}>
      {label && <label>{label}</label>}
      <div
        className={`${S["input"]} ${rest.readOnly ? S["readOnly"] : ""} ${
          disabled ? S["disabled"] : ""
        } ${error ? S["error"] : ""}`}
      >
        <input
          ref={ref}
          value={value as any} // HTMLInputElement는 value는 string만 받음
          onChange={(e) => onChange(e.target.value)}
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
}: TextareaProps) => (
  <div className={customClass}>
    {label && <label>{label}</label>}
    <textarea
      value={value}
      onChange={(e) => onChange(e.target.value)}
      onBlur={onBlur}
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
>(({ value, onChange, error, startDate, endDate, disabled, readOnly }, ref) => (
  <Calendar
    date={value}
    minDate={startDate}
    maxDate={endDate}
    setDate={(v) => onChange(v)}
    error={!!error}
    disabled={disabled}
    readOnly={readOnly}
  />
));

export const FileInput = forwardRef<
  HTMLInputElement,
  BaseInputProps<File | string | null>
>(({ onChange, onBlur, error, label, value, id, ...rest }, ref) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleClickText = () => {
    fileInputRef.current?.click(); // ✅ 텍스트 영역 클릭 시 파일 input 열기
  };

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
      className={`${S["fileWrap"]} ${rest.disabled ? S["disabled"] : ""}`}
      style={{ cursor: rest.readOnly || rest.disabled ? "default" : "pointer" }}
    >
      <div
        className={`${S["input"]}  ${error ? S["error"] : ""}`}
        onClick={handleClickText}
      >
        <input
          type="text"
          className={S["defaultInput"]}
          value={(isFile ? value?.name : value) || ""}
          readOnly
          placeholder="파일을 선택해 주세요."
        />
      </div>
      <input
        type="file"
        id={id}
        ref={fileInputRef}
        onChange={handleChange}
        onBlur={onBlur}
        style={{
          display: "none",
        }}
        disabled={rest.readOnly}
        {...rest}
      />
      <div className={S["btn"]}>파일업로드</div>
    </label>
  );
});

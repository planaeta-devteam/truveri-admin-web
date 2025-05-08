import { CalendarIcon } from "@icons/index";
// import { forwardRef } from "react";
import S from "./styles.module.scss";
import { forwardRef } from "react";

export interface CustomDateInputProps {
  onClick?: () => void;
  value?: string;
  error?: boolean;
  disabled?: boolean;
  readOnly?: boolean;
  isOpen?: boolean;
  size?: "S" | "M" | "L";
  placeholder?: string;
  hasTime?: boolean;
}
const CustomDateInput = forwardRef<HTMLInputElement, CustomDateInputProps>(
  (
    {
      onClick,
      value,
      error,
      disabled,
      readOnly,
      isOpen,
      size,
      placeholder,
      hasTime,
    },
    ref
  ) => {
    return (
      <div
        className={`${S["date-target"]} ${
          disabled ? S["disabled"] : readOnly ? S["readOnly"] : ""
        } ${size && S[size]} ${error && S["date-error"]} ${
          isOpen ? S["date-open"] : ""
        }`}
        onClick={onClick}
      >
        <input
          ref={ref}
          className={hasTime ? S["time"] : ""}
          type="text"
          readOnly
          defaultValue={value}
          placeholder={placeholder}
        />
        <CalendarIcon className={S["date-icon"]} />
      </div>
    );
  }
);

CustomDateInput.displayName = "CustomDateInput";

export default CustomDateInput;

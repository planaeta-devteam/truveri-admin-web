"use client";

import DatePicker from "react-datepicker";
import { ko } from "date-fns/locale";
import { getDay, setSeconds, setMinutes, setHours, format } from "date-fns";
import "./css/customDatePicker.scss";
import S from "./styles.module.scss";
import CustomDatePickerHeader from "./CustomDatePickerHeader";
import { useEffect, useRef, useState } from "react";
import { CalendarIcon } from "@icons/index";
import { useFormContext, useFormState } from "react-hook-form";
import { handleYearInputChange } from "@/utils/handler";

interface Props {
  name?: string;
  date: Date | null;
  setDate: (v: Date | null) => void;
  minDate?: Date | undefined;
  maxDate?: Date | undefined;
  dateFormat?: string;
  timeFormat?: string;
  timeIntervals?: number;
  disabled?: boolean;
  readOnly?: boolean;
  error?: boolean;
  placeholder?: string;
  showYearPicker?: boolean;
}
/** Exemple date & time format
 * "yyyy-MM-dd hh:mm"
 */
const Calendar = ({
  name,
  date,
  setDate,
  minDate,
  maxDate,
  dateFormat = "yyyy-MM-dd",
  timeFormat,
  timeIntervals = 30,
  disabled = false,
  readOnly = false,
  error = false,
  placeholder,
  showYearPicker,
}: Props) => {
  const [open, setOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const form = useFormContext(); // 있을 수도 있고, 없을 수도 있음
  const { errors, submitCount } = useFormState({ control: form.control, name });

  useEffect(() => {
    if (name && errors?.[name]) {
      inputRef.current?.focus();
    }
  }, [name && errors[name], submitCount]);

  const handleSetOpen = () => {
    setOpen((prev) => !prev);
  };

  const setDateFormat = (dateFormat: string, timeFormat?: string) => {
    return timeFormat ? dateFormat + " " + timeFormat : dateFormat;
  };

  return (
    <div
      className={`custom-react-datepicker__wrapper ${
        disabled ? "disabled" : ""
      }`}
    >
      <DatePicker
        locale={ko}
        // 날짜
        dateFormat={dateFormat}
        dayClassName={(date: Date) => (getDay(date) === 0 ? "sunDay" : "")}
        // 시간
        showTimeSelect={!!timeFormat}
        timeFormat={timeFormat}
        placeholderText={placeholder}
        timeIntervals={timeIntervals}
        injectTimes={[
          setHours(setMinutes(setSeconds(date || new Date(), 59), 59), 23),
        ]}
        // 기본설정
        value={date ? format(date, setDateFormat(dateFormat, timeFormat)) : ""}
        customInput={
          <div
            className={`${S["date-target"]} ${
              disabled ? S["disabled"] : readOnly ? S["readOnly"] : ""
            } ${error && S["date-error"]} ${open ? S["date-open"] : ""}`}
          >
            <input
              ref={inputRef}
              name={name}
              className={!!timeFormat ? S["time"] : ""}
              type="text"
              disabled={disabled}
              readOnly
              value={
                date ? format(date, setDateFormat(dateFormat, timeFormat)) : ""
              }
              onChange={(e) => {
                setOpen(false);
                const date = handleYearInputChange(e.target.value);
                setDate(date);
              }}
              placeholder={placeholder}
            />
            <CalendarIcon className={S["date-icon"]} />
          </div>
        }
        onCalendarOpen={handleSetOpen}
        onCalendarClose={handleSetOpen}
        selected={date}
        onChange={(value) => setDate(value)}
        {...(minDate ? { minDate } : {})}
        {...(maxDate ? { maxDate } : {})}
        disabled={disabled}
        renderCustomHeader={(props) => (
          <CustomDatePickerHeader {...props} showYearPicker={showYearPicker} />
        )}
        readOnly={readOnly}
        showYearPicker={showYearPicker}
      />
    </div>
  );
};
export default Calendar;

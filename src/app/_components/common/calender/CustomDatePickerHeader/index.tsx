import { ReactDatePickerCustomHeaderProps } from "react-datepicker";
import S from "./styles.module.scss";
import { CalendarArrowIcon } from "@icons/index";

const CustomDatePickerHeader = (
  props: ReactDatePickerCustomHeaderProps & { showYearPicker?: boolean }
) => {
  const formatDate = (d: Date): string => {
    const date = new Date(d);
    if (props.showYearPicker) {
      const yearItemNumber = 12;
      const currentYear = date.getFullYear();
      const startYear = currentYear - (currentYear % yearItemNumber) + 1;
      const endYear = startYear + yearItemNumber - 1;
      return `${startYear}년 - ${endYear}년`;
    } else {
      const year = date.getFullYear();
      return `${year}년 ${String(date.getMonth() + 1)
        .padStart(2, "0")
        .slice(-2)}월`;
    }
  };

  const decrease = (e: React.MouseEvent<HTMLButtonElement, MouseEvent>) => {
    e.preventDefault();
    props.showYearPicker ? props.decreaseYear() : props.decreaseMonth();
  };

  const increase = (e: React.MouseEvent<HTMLButtonElement, MouseEvent>) => {
    e.preventDefault();
    props.showYearPicker ? props.increaseYear() : props.increaseMonth();
  };

  return (
    <div className={S["calendar-header"]}>
      <button
        className={`${S["calendar-arrow"]} ${
          props.prevMonthButtonDisabled ? S["disabled"] : ""
        }`}
        onClick={decrease}
      >
        <CalendarArrowIcon
          width={20}
          height={20}
          className={S["calendar-arrow-prev"]}
        />
      </button>
      <div className={S["calendar-month"]}>{formatDate(props.date)}</div>
      <button
        className={`${S["calendar-arrow"]} ${
          props.prevMonthButtonDisabled ? S["disabled"] : ""
        }`}
        onClick={increase}
      >
        <CalendarArrowIcon
          width={20}
          height={20}
          className={S["calendar-arrow-next"]}
        />
      </button>
    </div>
  );
};

export default CustomDatePickerHeader;

import { format, toZonedTime } from "date-fns-tz";

interface DateFormatPropsType {
  date: Date;
  type?: string;
  isTime?: boolean;
}
export const formatNumber = (value: string | number): string => {
  const numberValue = typeof value === "string" ? parseFloat(value) : value;
  if (isNaN(numberValue)) return value.toString();
  return numberValue.toLocaleString("en-US");
};

export const formatDate = ({
  date,
  type = ".",
  isTime,
}: DateFormatPropsType) => {
  const setDate = new Date(date);

  const getYear = setDate.getFullYear();
  const getMonth = setDate.getMonth() + 1;
  const getDate = setDate.getDate();
  let stringDate = [getYear, getMonth, getDate].join(type);

  if (isTime) {
    stringDate += ` ${setDate.getTime()}:${setDate.getMinutes()}:${setDate.getSeconds()}`;
  }
  return stringDate;
};

export const KST = "Asia/Seoul";

export const formatDateTime = (dateInput: Date | string | null) => {
  if (!dateInput) {
    return { formattedDate: "-", formattedTime: "-" }; // 항상 객체 형태 유지
  }

  const date = typeof dateInput === "string" ? new Date(dateInput) : dateInput;
  const zonedDate = toZonedTime(date, KST);

  return {
    formattedDate: format(zonedDate, "yyyy.MM.dd", { timeZone: KST }),
    formattedTime: format(zonedDate, "HH:mm", { timeZone: KST }),
    formattedFullTime: format(zonedDate, "HH:mm:ss", { timeZone: KST }),
  };
};

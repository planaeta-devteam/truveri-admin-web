import { PageSearchParams } from "@/types/params";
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

export const formatDateTime = (
  dateInput: Date | string | null,
  dateJoin?: string
) => {
  if (!dateInput) {
    return { formattedDate: "-", formattedTime: "-", formattedFullTime: "-" };
  }

  let date: Date;

  if (typeof dateInput === "string") {
    // 타임존 미포함 문자열일 경우(예: "2025-06-17T02:50:49"), UTC 기준으로 파싱
    const isUTCString = /Z$/.test(dateInput);
    date = isUTCString ? new Date(dateInput) : new Date(dateInput + "Z"); // UTC로 보정
  } else {
    date = dateInput;
  }

  const zonedDate = toZonedTime(date, KST);
  const joinStr = dateJoin || ".";

  return {
    formattedDate: format(zonedDate, `yyyy${joinStr}MM${joinStr}dd`, {
      timeZone: KST,
    }),
    formattedTime: format(zonedDate, "HH:mm", { timeZone: KST }),
    formattedFullTime: format(zonedDate, "HH:mm:ss", { timeZone: KST }),
  };
};

export function getQueryObjectFromSearchParams(
  rawParams: Record<string, string | string[] | undefined>
): Record<string, string> {
  const filtered: Record<string, string> = {};

  for (const key in rawParams) {
    if (key === "page") continue;

    const value = rawParams[key];

    if (typeof value === "string" && value.trim() !== "") {
      filtered[key] = value;
    } else if (Array.isArray(value) && value[0]?.trim()) {
      filtered[key] = value[0];
    }
  }

  return Object.fromEntries(
    Object.entries(filtered).sort(([a], [b]) => a.localeCompare(b))
  );
}

export function pickFields<T extends object, K extends keyof T>(
  source: T,
  keys: K[]
): Pick<T, K> {
  const result = {} as Pick<T, K>;
  keys.forEach((key) => {
    if (key in source) {
      result[key] = source[key];
    }
  });
  return result;
}

export function formatBirthDate(dateStr: string): string {
  if (!/^\d{8}$/.test(dateStr)) return "";

  const year = dateStr.substring(0, 4);
  const month = dateStr.substring(4, 6);
  const day = dateStr.substring(6, 8);

  return `${year}.${month}.${day}`;
}

export function formatPhoneNumber(phone: string): string {
  const digits = phone.replace(/\D/g, "");

  if (digits.length === 11) {
    return `${digits.slice(0, 3)}-${digits.slice(3, 7)}-${digits.slice(7, 11)}`;
  }

  if (digits.length === 10) {
    return `${digits.slice(0, 3)}-${digits.slice(3, 6)}-${digits.slice(6, 10)}`;
  }

  return "";
}

export function setProtocol(url: string) {
  const urlRegex = /^https?:\/\//;
  return urlRegex.test(url) ? url : `https://${url}`;
}

export const setFileName = (title: string, mime?: string) => {
  return `${title}${mime ? `.${mime}` : ""}`;
};

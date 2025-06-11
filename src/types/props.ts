export interface CustomInputProps<T> {
  value: T;
  onChange: (value: T) => void;
  onBlur?: () => void;
  error?: string;
  label?: string;
  icon?: React.ReactNode;
  customClass?: string;
  onlyNumber?: boolean;
}

export type BaseInputProps<T = string> = CustomInputProps<T> &
  Omit<React.InputHTMLAttributes<HTMLInputElement>, "value" | "onChange">;

export type RadioInputProps = BaseInputProps & {
  selected: string;
};

export type TextareaProps<T = string> = CustomInputProps<T> &
  React.TextareaHTMLAttributes<HTMLTextAreaElement>;

export type CalendarInputProps<T> = BaseInputProps<T> & {
  startDate?: Date;
  endDate?: Date;
};

export interface CustomInputProps<T> {
  value: T;
  onChange: (value: T) => void;
  onBlur?: () => void;
  onDelete?: () => void;
  error?: string;
  label?: string;
  multiple?: boolean;
  icon?: React.ReactNode;
  customClass?: string;
  onlyNumber?: boolean;
  thousand?: boolean;
  right?: boolean;
}

export type BaseInputProps<T = string> = CustomInputProps<T> &
  Omit<React.InputHTMLAttributes<HTMLInputElement>, "value" | "onChange">;

export type RadioInputProps = BaseInputProps & {
  selected: string;
};

export type TextareaProps<T = string> = CustomInputProps<T> &
  React.TextareaHTMLAttributes<HTMLTextAreaElement> & {
    viewCount?: boolean;
  };

export type CalendarInputProps<T> = BaseInputProps<T> & {
  startDate?: Date;
  endDate?: Date;
};

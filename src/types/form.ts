export type BannerFormType = {
  isDisplayed: boolean;
  isPeriodUnlimited: boolean;
  startDate: Date | null;
  endDate: Date | null;
  name: string;
  file: File | string | null;
  thumbnail?: string;
  hasLink: boolean;
  link: string;
};

export interface HasWatchInputProps<T = string> {
  field: {
    value: T;
    onChange: (value: T) => void;
    onBlur?: () => void;
    name: string;
    ref?: React.Ref<any>;
  };
  type?: "start" | "end";
  error?: string;
  readOnly?: boolean;
  customClass?: string;
}

import { z } from "zod";

const ACCEPTED_IMAGE_TYPES = [
  "image/jpg",
  "image/jpeg",
  "image/png",
  "image/webp",
];

export const bannerFormSchema = z
  .object({
    isDisplayed: z.boolean(),
    isPeriodUnlimited: z.boolean(),
    startDate: z.date().nullable(),
    endDate: z.date().nullable(),
    name: z.string().min(1, "배너명을 입력해 주세요."),
    file: z
      .custom<File>((file) => file instanceof File, {
        message: "파일을 업로드해주세요.",
      })
      .refine(
        (file) =>
          ACCEPTED_IMAGE_TYPES.includes(file.type) ||
          file.type.startsWith("video/"),
        {
          message: "이미지 또는 영상 파일만 업로드 가능합니다.",
        }
      ),
    hasLink: z.boolean(),
    link: z.string(),
  })
  .refine(
    (data) => !(data.hasLink && !data.link),

    { message: "링크를 입력해 주세요.", path: ["link"] }
  )
  .superRefine((data, ctx) => {
    const isValidDate = (d: unknown): d is Date => {
      return d instanceof Date && !isNaN(d.getTime());
    };

    if (typeof window !== "undefined") {
      console.log("🎯 superRefine 실행됨", data);
    }

    if (data.isPeriodUnlimited) {
      if (!isValidDate(data.startDate)) {
        ctx.addIssue({
          path: ["startDate"],
          code: z.ZodIssueCode.custom,
          message: "시작일은 필수입니다.",
        });
      }

      if (!isValidDate(data.endDate)) {
        ctx.addIssue({
          path: ["endDate"],
          code: z.ZodIssueCode.custom,
          message: "종료일은 필수입니다.",
        });
      }

      if (
        isValidDate(data.startDate) &&
        isValidDate(data.endDate) &&
        data.startDate >= data.endDate
      ) {
        ctx.addIssue({
          path: ["endDate"],
          code: z.ZodIssueCode.custom,
          message: "종료일은 시작일 이후여야 합니다.",
        });
      }
    }
  });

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

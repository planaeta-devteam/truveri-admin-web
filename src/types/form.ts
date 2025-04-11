import { z } from "zod";

const ACCEPTED_IMAGE_TYPES = [
  "image/jpg",
  "image/jpeg",
  "image/png",
  "image/webp",
];

export const bannerFormSchema = z
  .object({
    visible: z.boolean(),
    period: z.boolean(),
    startDate: z.date().nullable(),
    endDate: z.date().nullable(),
    bannerTitle: z.string().min(1, "배너명을 입력해 주세요."),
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
  .refine((data) => !(data.period && !data.startDate), {
    message: "시작일은 필수입니다.",
    path: ["startDate"],
  })
  .refine(
    (data) => !(data.period && !data.endDate),

    { message: "종료일은 필수입니다.", path: ["endDate"] }
  )
  .refine(
    (data) => {
      if (data.startDate && data.endDate) {
        return data.startDate < data.endDate;
      }
      return true;
    },
    { message: "종료일은 시작일 이후여야 합니다.", path: ["endDate"] }
  )
  .refine(
    (data) => !(data.hasLink && !data.link),

    { message: "링크를 입력해 주세요.", path: ["link"] }
  );

export type BannerFormType = z.infer<typeof bannerFormSchema>;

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
  customClass?: string;
}

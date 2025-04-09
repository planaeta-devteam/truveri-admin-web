"use client";

import Image from "next/image";
import { Children, PropsWithChildren, useRef, useState } from "react";
import S from "./styles.module.scss";
import {
  CalenderInput,
  FileInput,
  RadioBtn,
  TextInput,
} from "@/app/_components/common/input";
import {
  Controller,
  FormProvider,
  SubmitHandler,
  useForm,
} from "react-hook-form";
import {
  BANNER_FORM_DEFAULT_VALUE,
  BANNER_LINK,
  BANNER_PERIOD,
  BANNER_VISIBLE,
} from "@/constants/form";
import { LinkInput } from "../../linkInput";
import DateInput from "../../dateInput";
import { zodResolver } from "@hookform/resolvers/zod";
import { BannerFormType, bannerFormSchema } from "@/types/form";
import { FilePreview } from "../../filePreview";

interface VideoThumbnailResult {
  url: string;
  width: number;
  height: number;
}
const getVideoThumbnail = (
  file: File,
  captureTime = 0.5
): Promise<VideoThumbnailResult> => {
  return new Promise((resolve, reject) => {
    const video = document.createElement("video");
    video.src = URL.createObjectURL(file);
    video.crossOrigin = "anonymous";
    video.muted = true;
    video.playsInline = true;

    video.onloadedmetadata = () => {
      video.currentTime = captureTime;
    };

    video.onseeked = () => {
      try {
        const width = video.videoWidth;
        const height = video.videoHeight;
        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;

        const ctx = canvas.getContext("2d");
        if (!ctx) return reject("Canvas context not found");

        ctx.drawImage(video, 0, 0, width, height);
        const url = canvas.toDataURL("image/png");
        resolve({ url, width, height });
      } catch (err) {
        reject(err);
      }
    };

    video.onerror = (err) => reject(err);
  });
};

interface LabelInputProps extends PropsWithChildren {
  label: string;
  full?: boolean;
}
const LabelInput = ({ label, full, children }: LabelInputProps) => (
  <div className={S.formItem} style={{ width: full ? "100%" : undefined }}>
    <label className={S.formLabel}>{label}</label>
    {children}
  </div>
);

interface Props {
  bannerId?: number;
}
const BannerRegist = ({ bannerId }: Props) => {
  const [file, setFile] = useState<File | null>(null);
  const [thumbnail, setThumbnail] = useState<VideoThumbnailResult | null>(null);

  const methods = useForm<BannerFormType>({
    mode: "onChange",
    resolver: zodResolver(bannerFormSchema),
    defaultValues: BANNER_FORM_DEFAULT_VALUE,
    shouldFocusError: true,
  });

  const { handleSubmit, control, setValue, clearErrors } = methods;

  const handleThumbnail = async () => {
    if (!file) return;
    try {
      const result = await getVideoThumbnail(file);
      setThumbnail(result);
    } catch (err) {
      console.error("썸네일 생성 실패", err);
    }
  };

  const onSubmit: SubmitHandler<BannerFormType> = (data) => {
    console.log("---data::", data);
  };

  return (
    <FormProvider {...methods}>
      <form className={S.form} onSubmit={handleSubmit(onSubmit)}>
        <div className={S.row}>
          <LabelInput label="노출">
            <div className={S.visibleInput}>
              {BANNER_VISIBLE.map((item, index) => (
                <Controller
                  key={index}
                  name="visible"
                  control={control}
                  render={({ field }) => (
                    <RadioBtn
                      id={`visible-${item.value}`}
                      label={item.name}
                      value={item.value}
                      name={field.name}
                      onChange={(val) => field.onChange(val === "true")}
                      selected={String(field.value)}
                    />
                  )}
                />
              ))}
            </div>
          </LabelInput>
          <LabelInput label="노출기간">
            <div className={S.periodInput}>
              {BANNER_PERIOD.map((item, index) => (
                <Controller
                  key={index}
                  name="period"
                  control={control}
                  render={({ field }) => (
                    <RadioBtn
                      id={`period-${item.value}`}
                      label={item.name}
                      value={item.value}
                      name={field.name}
                      onChange={(val) => {
                        if (val === "false") {
                          setValue("startDate", null);
                          setValue("endDate", null);
                          clearErrors(["startDate", "endDate"]);
                        }
                        field.onChange(val === "true");
                      }}
                      selected={String(field.value)}
                    />
                  )}
                />
              ))}
            </div>
            <Controller
              name="startDate"
              control={control}
              render={({ field, fieldState }) => (
                <DateInput field={field} error={fieldState.error?.message} />
              )}
            />
            ~
            <Controller
              name="endDate"
              control={control}
              render={({ field, fieldState }) => (
                <DateInput field={field} error={fieldState.error?.message} />
              )}
            />
          </LabelInput>
        </div>
        <div className={S.row}>
          <LabelInput label="배너명" full>
            <Controller
              name="bannerTitle"
              control={control}
              render={({ field, fieldState }) => (
                <TextInput
                  {...field}
                  customClass={S["bannerTitle"]}
                  error={fieldState.error?.message}
                  placeholder="배너명을 입력해 주세요."
                />
              )}
            />
          </LabelInput>
        </div>
        <div className={S.row}>
          <LabelInput label="이미지/영상" full>
            <Controller
              name="file"
              control={control}
              render={({ field, fieldState }) => (
                <FileInput
                  {...field}
                  id={field.name}
                  accept="image/*,video/*"
                  placeholder="파일을 선택해 주세요."
                  error={fieldState.error?.message}
                />
              )}
            />
          </LabelInput>
        </div>
        <div className={S.row}>
          <LabelInput label="">
            <FilePreview />
          </LabelInput>
        </div>
        <div className={S.row}>
          <LabelInput label="링크">
            <div className={S.periodInput}>
              {BANNER_LINK.map((item, index) => (
                <Controller
                  key={index}
                  name="hasLink"
                  control={control}
                  render={({ field }) => (
                    <RadioBtn
                      id={`hasLink-${item.value}`}
                      label={item.name}
                      value={item.value}
                      name={field.name}
                      onChange={(val) => {
                        if (val === "false") {
                          setValue("link", "");
                          clearErrors("link");
                        }
                        field.onChange(val === "true");
                      }}
                      selected={String(field.value)}
                    />
                  )}
                />
              ))}
            </div>
          </LabelInput>
        </div>
        <div className={S.row}>
          <LabelInput label="" full>
            <Controller
              name="link"
              control={control}
              render={({ field, fieldState }) => (
                <LinkInput
                  field={field}
                  error={fieldState.error?.message}
                  customClass={S["link"]}
                />
              )}
            />
          </LabelInput>
        </div>

        {thumbnail && (
          <Image
            className={S["thumbnail"]}
            src={thumbnail.url}
            alt="썸네일"
            width={thumbnail.width}
            height={thumbnail.height}
          />
        )}

        {file && (
          <video
            src={URL.createObjectURL(file)}
            controls
            width="480"
            height="auto"
            style={{ marginTop: 16 }}
          />
        )}

        {file && (
          <button onClick={handleThumbnail} style={{ marginTop: 12 }}>
            썸네일 생성
          </button>
        )}
        <button type="submit">등록</button>
      </form>
    </FormProvider>
  );
};

export default BannerRegist;

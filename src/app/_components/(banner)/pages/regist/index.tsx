"use client";

import S from "./styles.module.scss";
import { FileInput, RadioBtn, TextInput } from "@/app/_components/common/input";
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
import { BannerFormType } from "@/types/form";
import { FilePreview } from "../../filePreview";
import LabelWrap from "@/app/_components/common/labelWrap";
import RegistCancelBtn from "../../registCancelBtn";
import Button from "@/app/_components/common/button";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { Modal } from "@/app/_components/common/modal";
import {
  BannerType,
  createBanner,
  deleteBanner,
  getBannerDetail,
  updateBanner,
} from "@/service/banner";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import APIS from "@/utils/apis";
import {
  isAcceptedImage,
  isAcceptedVideo,
  uploadImage,
  uploadVideoWithThumbnail,
} from "@/utils/handler";
import Toast from "@/app/_components/common/toast";

const labelWidth = "80px";

const setBodyData = async (data: BannerFormType, isCreate?: boolean) => {
  const file = data.file as File | string;

  const getStartDate = () =>
    !data.isPeriodUnlimited && data.startDate
      ? (data.startDate as Date).toISOString()
      : new Date().toISOString();

  const getEndDate = () =>
    !data.isPeriodUnlimited && data.endDate
      ? (data.endDate as Date).toISOString()
      : new Date("2999-12-31").toISOString();

  const setBody: BannerType = {
    name: data.name,
    isPeriodUnlimited: data.isPeriodUnlimited,
    showStartAt: getStartDate(),
    showEndAt: getEndDate(),
    isDisplayed: data.isDisplayed,
    link: data.link || "",
  };

  if (isCreate) setBody.displayOrder = 1;

  if (isAcceptedImage(file)) {
    const bannerImageUrl =
      file instanceof File ? await uploadImage(file) : file;
    setBody.bannerImageUrl = bannerImageUrl;
  } else if (isAcceptedVideo(file)) {
    const [videoUrl, thumbnailUrl] =
      file instanceof File
        ? await uploadVideoWithThumbnail(file)
        : [file, data.thumbnail];

    // 썸네일, 영상 업로드 api Promise.all
    setBody.bannerVideoUrl = videoUrl;
    setBody.thumnailImageUrl = thumbnailUrl;
  } else {
    throw Error("file type 오류 :: " + data.file);
  }

  return setBody;
};
interface Props {
  bannerId?: number;
  type: "DETAIL" | "MODIFY" | "CREATE";
}
const BannerRegist = ({ bannerId, type }: Props) => {
  const queryClient = useQueryClient();
  const router = useRouter();

  const isDetail = type === "DETAIL";

  const { data: detailData } = useQuery({
    queryKey: [APIS.BANNER_DETAIL.queryKey, bannerId],
    queryFn: () => (bannerId ? getBannerDetail(bannerId) : undefined),
    enabled: !!bannerId,
  });

  const createMutate = useMutation({
    mutationFn: (body: BannerType) => createBanner(body),
    onSuccess: (data) => {
      queryClient.invalidateQueries({
        queryKey: [APIS.BANNER_LIST.queryKey],
      });
      queryClient.invalidateQueries({
        queryKey: [APIS.BANNER_DETAIL.queryKey, bannerId],
      });
      Toast({
        title: "등록되었습니다.",
      });
      router.push(`/banner/detail/${data.id}`);
    },
  });

  const modifyMutate = bannerId
    ? useMutation({
        mutationFn: (body: BannerType) => updateBanner(bannerId, body),
        onSuccess: () => {
          queryClient.invalidateQueries({
            queryKey: [APIS.BANNER_LIST.queryKey],
          });
          queryClient.invalidateQueries({
            queryKey: [APIS.BANNER_DETAIL.queryKey, bannerId],
          });
          Toast({
            title: "수정되었습니다.",
          });
          router.push(`/banner/detail/${bannerId}`);
        },
      })
    : undefined;

  const deleteMutate = useMutation({
    mutationFn: (id: number) => deleteBanner(id),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [APIS.BANNER_LIST.queryKey],
      });
      router.push(`/banner`);
    },
  });

  const methods = useForm<BannerFormType>({
    mode: "onChange",
    defaultValues: BANNER_FORM_DEFAULT_VALUE,
    shouldFocusError: true,
  });

  const {
    handleSubmit,
    control,
    setValue,
    clearErrors,
    reset,
    getValues,
    formState: { errors },
  } = methods;

  useEffect(() => {
    if (!detailData) return;
    if (type === "CREATE") return;

    const isPeriodUnlimited = detailData.isPeriodUnlimited;

    const setData: BannerFormType = {
      isDisplayed: detailData.isDisplayed,
      isPeriodUnlimited: isPeriodUnlimited,
      startDate: isPeriodUnlimited ? null : new Date(detailData.showStartAt),
      endDate: isPeriodUnlimited ? null : new Date(detailData.showEndAt),
      name: detailData.name,
      file: detailData.bannerImageUrl || detailData.bannerVideoUrl || null,
      hasLink: !!detailData.link,
      link: detailData.link || "",
    };

    if (detailData.thumnailImageUrl) {
      setData.thumbnail = detailData.thumnailImageUrl;
    }

    reset(setData);
  }, [type, detailData]);

  const onSubmit: SubmitHandler<BannerFormType> = async (data) => {
    try {
      Modal.confirm({
        title: "배너를 등록합니다.",
        onConfirm: async () => {
          createMutate.mutate(await setBodyData(data, type === "CREATE"));
        },
      });
    } catch (err) {
      // 에러
    }
  };

  const onModify: SubmitHandler<BannerFormType> = async (data) => {
    try {
      modifyMutate?.mutate(await setBodyData(data));
    } catch {}
  };

  return (
    <FormProvider {...methods}>
      <form
        className={S["form"]}
        onSubmit={handleSubmit(type === "CREATE" ? onSubmit : onModify)}
      >
        <div className={S["form-wrap"]}>
          <div className={S["row"]}>
            <LabelWrap label="노출" labelW={labelWidth}>
              <div className={S.visibleInput}>
                {BANNER_VISIBLE.map((item, index) => (
                  <Controller
                    key={index}
                    name="isDisplayed"
                    control={control}
                    render={({ field }) => (
                      <RadioBtn
                        id={`isDisplayed-${item.value}`}
                        label={item.name}
                        value={item.value}
                        name={field.name}
                        onChange={(val) => field.onChange(val === "true")}
                        selected={String(field.value)}
                        readOnly={isDetail}
                      />
                    )}
                  />
                ))}
              </div>
            </LabelWrap>
            <LabelWrap label="노출기간" full labelW={labelWidth}>
              <div className={S.periodInput}>
                {BANNER_PERIOD.map((item, index) => (
                  <Controller
                    key={index}
                    name="isPeriodUnlimited"
                    control={control}
                    render={({ field }) => (
                      <RadioBtn
                        id={`isPeriodUnlimited-${item.value}`}
                        label={item.name}
                        value={item.value}
                        name={field.name}
                        onChange={(val) => {
                          if (val === "true") {
                            setValue("startDate", null);
                            setValue("endDate", null);
                            clearErrors(["startDate", "endDate"]);
                          }
                          field.onChange(val === "true");
                        }}
                        selected={String(field.value)}
                        readOnly={isDetail}
                      />
                    )}
                  />
                ))}
              </div>
              <Controller
                name="startDate"
                control={control}
                rules={{
                  validate: (value) => {
                    const values = getValues();
                    if (!values.isPeriodUnlimited && !value) {
                      return "시작일은 필수입니다.";
                    }
                    return true;
                  },
                }}
                render={({ field, fieldState }) => (
                  <DateInput
                    field={field}
                    type="start"
                    error={fieldState.error?.message}
                    readOnly={isDetail}
                  />
                )}
              />
              ~
              <Controller
                name="endDate"
                control={control}
                rules={{
                  validate: (value) => {
                    const values = getValues();
                    if (!values.isPeriodUnlimited && !value) {
                      return "종료일은 필수입니다.";
                    }
                    return true;
                  },
                }}
                render={({ field, fieldState }) => (
                  <DateInput
                    field={field}
                    type="end"
                    error={fieldState.error?.message}
                    readOnly={isDetail}
                  />
                )}
              />
            </LabelWrap>
          </div>
          <div className={S["row"]}>
            <LabelWrap label="배너명" full labelW={labelWidth}>
              <Controller
                name="name"
                control={control}
                rules={{
                  validate: (value) => {
                    if (!value) {
                      return "배너명을 입력해 주세요.";
                    }
                    return true;
                  },
                }}
                render={({ field, fieldState }) => (
                  <TextInput
                    {...field}
                    customClass={S["bannerTitle"]}
                    error={fieldState.error?.message}
                    placeholder="배너명을 입력해 주세요."
                    readOnly={isDetail}
                  />
                )}
              />
            </LabelWrap>
          </div>
          <Controller
            name="file"
            control={control}
            rules={{
              validate: (value) => {
                if (!value) {
                  return "파일을 업로드해주세요.";
                }
                if (!isAcceptedImage(value) && !isAcceptedVideo(value)) {
                  return "이미지 또는 영상 파일만 업로드 가능합니다.";
                }

                return true;
              },
            }}
            render={({ field, fieldState }) => (
              <>
                <div className={S["row"]}>
                  <LabelWrap label="이미지/영상" full labelW={labelWidth}>
                    <FileInput
                      {...field}
                      id={field.name}
                      accept="image/*,video/*"
                      placeholder="파일을 선택해 주세요."
                      error={fieldState.error?.message}
                      readOnly={isDetail}
                    />
                  </LabelWrap>
                </div>
                {!!field.value && (
                  <div className={S["row"]}>
                    <LabelWrap labelW={labelWidth}>
                      <FilePreview readOnly={isDetail} />
                    </LabelWrap>
                  </div>
                )}
              </>
            )}
          />
          <div className={S["row"]}>
            <LabelWrap label="링크" labelW={labelWidth}>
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
                        readOnly={isDetail}
                      />
                    )}
                  />
                ))}
              </div>
            </LabelWrap>
          </div>
          <div className={S["row"]}>
            <LabelWrap full labelW={labelWidth}>
              <Controller
                name="link"
                control={control}
                rules={{
                  validate: (value) => {
                    const values = getValues();
                    if (values.hasLink && !value) {
                      return "링크를 입력해 주세요.";
                    }
                    return true;
                  },
                }}
                render={({ field, fieldState }) => (
                  <LinkInput
                    field={field}
                    error={fieldState.error?.message}
                    customClass={S["link"]}
                    readOnly={isDetail}
                  />
                )}
              />
            </LabelWrap>
          </div>
        </div>

        <div className={S["handler"]}>
          {type === "DETAIL" && (
            <>
              <Button
                width="120px"
                type="LINE"
                text="삭제"
                onClick={() =>
                  Modal.confirm({
                    title: "배너를 삭제합니다.",
                    confirmBtn: "삭제",
                    onConfirm: () => {
                      bannerId && deleteMutate.mutate(bannerId);
                    },
                  })
                }
              />
              <Button
                width="120px"
                type="FILL"
                text="수정"
                onClick={() => router.push(`/banner/modify/${bannerId}`)}
              />
            </>
          )}
          {type === "CREATE" && (
            <>
              <RegistCancelBtn control={control} />
              <Button width="120px" type="FILL" submit text="배너등록" />
            </>
          )}
          {type === "MODIFY" && (
            <>
              <RegistCancelBtn control={control} />
              <Button width="120px" type="FILL" submit text="수정 완료" />
            </>
          )}
        </div>
      </form>
    </FormProvider>
  );
};

export default BannerRegist;

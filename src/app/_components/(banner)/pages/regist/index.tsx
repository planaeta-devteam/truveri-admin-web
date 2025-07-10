"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import S from "./styles.module.scss";
import {
  Controller,
  FormProvider,
  SubmitHandler,
  useForm,
} from "react-hook-form";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  BANNER_FORM_DEFAULT_VALUE,
  BANNER_LINK,
  BANNER_PERIOD,
  BANNER_VISIBLE,
} from "@/constants/form";
import { BannerFormType } from "@/types/form";
import {
  LabelWrap,
  Button,
  Modal,
  Toast,
  FileInput,
  RadioBtn,
  TextInput,
} from "@components/common";
import APIS from "@/utils/apis";
import {
  BannerType,
  createBanner,
  deleteBanner,
  getBannerDetail,
  updateBanner,
} from "@/service/banner";
import {
  checkFileSize,
  extractErrorCode,
  isAcceptedImage,
  isAcceptedVideo,
  uploadImage,
  uploadVideoWithThumbnail,
} from "@/utils/handler";
import useLoadingStore from "@/store/useLoadingStore";
import {
  LinkInput,
  DateInput,
  FilePreview,
  RegistCancelBtn,
} from "@components/(banner)";
import { isAxiosError } from "axios";

const labelWidth = "120px";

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
  const setIsLoading = useLoadingStore((state) => state.setIsLoading);

  const isDetail = type === "DETAIL";

  const { data: detailData } = useQuery({
    queryKey: [APIS.BANNER_DETAIL.queryKey, bannerId],
    queryFn: () => (bannerId ? getBannerDetail(bannerId) : undefined),
    enabled: !!bannerId,
  });

  const createMutate = useMutation({
    mutationFn: (body: BannerType) => createBanner(body),
    onSuccess: async (data) => {
      await queryClient.invalidateQueries({
        queryKey: [APIS.BANNER_DETAIL.queryKey, bannerId],
      });
      queryClient.invalidateQueries({
        queryKey: [APIS.BANNER_LIST.queryKey],
      });
      Toast({
        title: "등록되었습니다.",
      });
      router.push(`/banner/detail/${data.id}`);
    },
    onError: (err) => {
      if (isAxiosError(err)) {
        const msg = err.response?.data.message;
        const errorCode = extractErrorCode(msg);

        if (errorCode === "MAX") {
          Modal.alert({
            title: "등록 불가",
            content: "최대 10개까지 등록 가능합니다.",
          });
        }
      }
    },
    onSettled: () => {
      setIsLoading(false);
    },
  });

  const modifyMutate = bannerId
    ? useMutation({
        mutationFn: (body: BannerType) => updateBanner(bannerId, body),
        onSuccess: async () => {
          await queryClient.invalidateQueries({
            queryKey: [APIS.BANNER_DETAIL.queryKey, bannerId],
          });
          queryClient.invalidateQueries({
            queryKey: [APIS.BANNER_LIST.queryKey],
          });
          Toast({
            title: "수정되었습니다.",
          });
          router.push(`/banner/detail/${bannerId}`);
        },
        onSettled: () => {
          setIsLoading(false);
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

  const { handleSubmit, control, setValue, clearErrors, reset, getValues } =
    methods;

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
    Modal.confirm({
      title: "배너를 등록합니다.",
      onConfirm: async () => {
        setIsLoading(true);
        createMutate.mutate(await setBodyData(data, type === "CREATE"));
      },
    });
  };

  const onModify: SubmitHandler<BannerFormType> = async (data) => {
    setIsLoading(true);
    modifyMutate?.mutate(await setBodyData(data));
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
              <div className={S["visibleInput"]}>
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
              <div className={S["periodInput"]}>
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
              <div className={S["calenderWrap"]}>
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
              </div>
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
                    customClass={S["linkBtn"]}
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
                width="160px"
                type="LINE"
                text="삭제"
                color="ERROR"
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
                width="160px"
                type="FILL"
                text="수정"
                onClick={() => router.push(`/banner/modify/${bannerId}`)}
              />
            </>
          )}
          {type === "CREATE" && (
            <>
              <RegistCancelBtn control={control} />
              <Button width="160px" type="FILL" submit text="배너등록" />
            </>
          )}
          {type === "MODIFY" && (
            <>
              <RegistCancelBtn control={control} detailData={detailData} />
              <Button width="160px" type="FILL" submit text="수정 완료" />
            </>
          )}
        </div>
      </form>
    </FormProvider>
  );
};

export default BannerRegist;

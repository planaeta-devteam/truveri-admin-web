"use client";

import { ARTIST_FORM_DEFAULT_VALUE, NATIONAL_LIST } from "@/constants/form";
import { ArtistFormType } from "@/types/form";
import {
  Controller,
  FormProvider,
  SubmitHandler,
  useForm,
} from "react-hook-form";
import S from "./styles.module.scss";
import {
  Button,
  LabelWrap,
  Modal,
  SelectBox,
  TextAreaInput,
  TextInput,
  Toast,
} from "@/app/_components/common";
import RegistCancelBtn from "../../registCancelBtn";
import DndImgPreview from "@/app/_components/common/dndImgPreview";
import { DeleteIcon, EmptyPhotoIcon, UploadIcon } from "@icons/index";

import Calendar from "@/app/_components/common/calender";
import CheckBox from "@/app/_components/common/checkBox";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  CreateArtistParamsType,
  createArtist,
  getArtistDetail,
  uploadFile,
} from "@/service/artist";
import { format } from "date-fns";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import APIS from "@/utils/apis";
import useDataPageLoading from "@/hooks/useDataPageLoading";
import AddYearTitleLinkList from "@/app/_components/common/addYearTitleLinkList";
import AddRangeTitleList from "@/app/_components/common/addRangeTitleList";
import AddYearTitleList from "@/app/_components/common/addYearTitleList";
import EmptyText from "@/app/_components/common/emptyText";
import { parseJSONString } from "@/utils/handler";

interface Props {
  artistId?: number;
  type: "DETAIL" | "MODIFY" | "CREATE";
}
const ArtistRegist = ({ artistId, type }: Props) => {
  const router = useRouter();
  const queryClient = useQueryClient();

  const isDetail = type === "DETAIL";

  const { data: detailData, isLoading } = useQuery({
    queryKey: [APIS.ARTIST_DETAIL.queryKey, artistId],
    queryFn: () => (artistId ? getArtistDetail(artistId) : undefined),
    enabled: !!artistId,
  });

  useDataPageLoading(isLoading);

  const methods = useForm<ArtistFormType>({
    mode: "onChange",
    defaultValues: ARTIST_FORM_DEFAULT_VALUE,
    shouldFocusError: true,
  });

  const { mutate, isPending } = useMutation({
    mutationFn: (data: CreateArtistParamsType) => createArtist(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [APIS.ARTIST_LIST.queryKey] });
      router.push("/artist");
    },
  });

  const { handleSubmit, control, setValue, clearErrors, reset, getValues } =
    methods;

  const setJSONString = <T extends string | object>(
    data: T[]
  ): string | undefined => (data && data.length ? JSON.stringify(data) : "");

  useEffect(() => {
    if (!detailData) return;
    if (type === "CREATE") return;

    const setData: ArtistFormType = {
      name: detailData.name,
      nameEn: detailData.nameEn,
      nameEtc: detailData.nameEtc || "",
      birthDate: detailData.birthDate,
      deathDate:
        detailData.deathDate === "활동중" ? null : detailData.deathDate,
      nationality: { id: detailData.nationality, name: detailData.nationality },
      email: detailData.email,
      snsAdress: detailData.snsAdress,
      artistPhoto: detailData.artistPhoto,
      youtubeUrl: parseJSONString(detailData.youtubeUrl),
      education: parseJSONString(detailData.education),
      awards: parseJSONString(detailData.awards),
      collection: detailData.collection,
      literature: parseJSONString(detailData.literature),
      soloExhibitions: parseJSONString(detailData.soloExhibitions),
      selectedExhibitions: parseJSONString(detailData.selectedExhibitions),
      biennials: parseJSONString(detailData.biennials),
    };

    reset(setData);
  }, [type, detailData]);

  const onSubmit: SubmitHandler<ArtistFormType> = (data) => {
    Modal.confirm({
      title: "아티스트 등록",
      content: "등록하시겠습니까?",
      onConfirm: async () => {
        try {
          const setData: CreateArtistParamsType = {
            name: data.name,
            nameEn: data.nameEn,
            nameEtc: data.nameEtc,
            birthDate: format(data.birthDate, "yyyy"),
            deathDate: data.deathDate
              ? format(data.deathDate, "yyyy")
              : "활동중",
            nationality: data.nationality.id,
            email: data.email,
            snsAdress: data.snsAdress,
            youtubeUrl: setJSONString(data.youtubeUrl),
            education: setJSONString(data.education),
            awards: setJSONString(data.awards),
            collection: data.collection,
            literature: setJSONString(data.literature),
            soloExhibitions: setJSONString(data.soloExhibitions),
            selectedExhibitions: setJSONString(data.selectedExhibitions),
            biennials: setJSONString(data.biennials),
          };

          if (data.artistPhoto instanceof File) {
            const uploadData = await uploadFile(data.artistPhoto);
            setData.artistPhoto = uploadData.url;
          } else if (typeof data.artistPhoto === "string") {
            setData.artistPhoto = data.artistPhoto;
          }

          mutate(setData);
        } catch (err) {
          Toast({ title: "등록 실패" });
        } finally {
        }
      },
    });
  };
  const onModify: SubmitHandler<ArtistFormType> = async (data) => {};

  return (
    <FormProvider {...methods}>
      <form
        className={S["form"]}
        onSubmit={handleSubmit(type === "CREATE" ? onSubmit : onModify)}
      >
        <div className={S["form-wrap"]}>
          <LabelWrap dir="column" label="Artist" required={!isDetail}>
            <div className={S["column"]}>
              <Controller
                name="name"
                control={control}
                rules={{
                  validate: (value) => {
                    if (!value) {
                      return "아티스트명을 입력해 주세요.";
                    }
                    return true;
                  },
                }}
                render={({ field, fieldState }) => (
                  <TextInput
                    {...field}
                    error={fieldState.error?.message}
                    placeholder="아티스트명을 입력해 주세요."
                    readOnly={isDetail}
                  />
                )}
              />
              <Controller
                name="nameEn"
                control={control}
                render={({ field }) =>
                  isDetail && !field.value ? (
                    <EmptyText text="등록된 영문명이 없습니다." />
                  ) : (
                    <TextInput
                      {...field}
                      placeholder={
                        isDetail ? "" : "아티스트 영문명을 입력해 주세요.(선택)"
                      }
                      readOnly={isDetail}
                    />
                  )
                }
              />
              <Controller
                name="nameEtc"
                control={control}
                render={({ field }) =>
                  isDetail && !field.value ? (
                    <EmptyText text="등록된 한문명이 없습니다." />
                  ) : (
                    <TextInput
                      {...field}
                      placeholder={
                        isDetail ? "" : "아티스트 한문명을 입력해 주세요.(선택)"
                      }
                      readOnly={isDetail}
                    />
                  )
                }
              />
            </div>
          </LabelWrap>
          <LabelWrap dir="column" label="Artist Photo" full>
            <Controller
              name="artistPhoto"
              render={({ field, fieldState }) => {
                const img = field.value;

                return (
                  <DndImgPreview
                    img={
                      img === null
                        ? undefined
                        : typeof img === "string"
                        ? img
                        : URL.createObjectURL(img)
                    }
                    onDelete={() => field.onChange(null)}
                    setFile={field.onChange}
                    readonly={isDetail}
                  >
                    <div className={S["thumbnailEmpty"]}>
                      {isDetail ? (
                        <>
                          <EmptyPhotoIcon width={120} height={120} />
                          <p>등록된 이미지가 없습니다.</p>
                        </>
                      ) : (
                        <>
                          <UploadIcon width={60} height={60} />
                          <p>
                            여기에 파일을 드래그하거나
                            <br />
                            클릭해서 업로드하세요
                          </p>
                        </>
                      )}
                    </div>
                  </DndImgPreview>
                );
              }}
            />
          </LabelWrap>

          <div className={S["row"]}>
            <LabelWrap
              dir="column"
              label="Birth Year"
              full
              required={!isDetail}
            >
              <div className={S["birthAndDeath"]}>
                {!isDetail && (
                  <Controller
                    name="deathDate"
                    render={({ field, fieldState }) => {
                      const checked = field.value === null;
                      return (
                        <div>
                          <CheckBox
                            label={"활동중"}
                            checked={checked}
                            onChange={(e) => {
                              field.onChange(e.target.checked ? null : "");
                            }}
                          />
                        </div>
                      );
                    }}
                  />
                )}
                <Controller
                  name="birthDate"
                  rules={{
                    validate: (value) => {
                      if (!value) {
                        return "생연도를 입력해 주세요.";
                      }
                      return true;
                    },
                  }}
                  render={({ field, fieldState }) => (
                    <Calendar
                      date={field.value}
                      setDate={(v) => {
                        console.log("되냐 ??", v);
                        field.onChange(v);
                      }}
                      maxDate={new Date()}
                      error={!!fieldState.error?.message}
                      dateFormat="yyyy"
                      placeholder="YYYY"
                      showYearPicker
                      readOnly={isDetail}
                    />
                  )}
                />
                ~
                <Controller
                  name="deathDate"
                  rules={{
                    validate: (value) => {
                      if (value !== null && !value) {
                        return "생연도를 입력해 주세요.";
                      }
                      return true;
                    },
                  }}
                  render={({ field, fieldState }) => {
                    const checked = field.value === null;

                    return (
                      <Calendar
                        date={field.value}
                        setDate={(v) => field.onChange(v)}
                        error={!!fieldState.error?.message}
                        dateFormat="yyyy"
                        placeholder={checked ? "활동중" : "YYYY"}
                        disabled={!isDetail && checked}
                        showYearPicker
                        readOnly={isDetail}
                      />
                    );
                  }}
                />
              </div>
            </LabelWrap>
            <LabelWrap
              dir="column"
              label="Nationality"
              full
              required={!isDetail}
            >
              <Controller
                name="nationality"
                rules={{
                  validate: (value) => {
                    if (!value) {
                      return "국적을 선택해 주세요.";
                    }
                    return true;
                  },
                }}
                render={({ field, fieldState }) => (
                  <SelectBox
                    options={NATIONAL_LIST}
                    selected={field.value}
                    isError={!!fieldState.error?.message}
                    onChange={field.onChange}
                    readonly={isDetail}
                  />
                )}
              />
            </LabelWrap>
          </div>
          <div className={S["row"]}>
            <LabelWrap dir="column" label="Email" full>
              <Controller
                name="email"
                control={control}
                render={({ field }) =>
                  isDetail && !field.value ? (
                    <EmptyText />
                  ) : (
                    <TextInput
                      {...field}
                      placeholder={isDetail ? "" : "이메일을 입력해 주세요."}
                      readOnly={isDetail}
                    />
                  )
                }
              />
            </LabelWrap>
            <LabelWrap dir="column" label="SNS Address" full>
              <Controller
                name="snsAdress"
                control={control}
                render={({ field }) =>
                  isDetail && !field.value ? (
                    <EmptyText />
                  ) : (
                    <TextInput
                      {...field}
                      placeholder={isDetail ? "" : "SNS를 입력해 주세요."}
                      readOnly={isDetail}
                    />
                  )
                }
              />
            </LabelWrap>
          </div>
          <LabelWrap dir="column" label="Video" full>
            <Controller
              name="youtubeUrl"
              render={({ field }) => {
                const contentList: ArtistFormType["youtubeUrl"] = field.value;
                return isDetail && !contentList.length ? (
                  <EmptyText />
                ) : (
                  <>
                    {contentList?.map(({ year, title, link }, index) => (
                      <div key={`${title}-${index}`} className={S["content"]}>
                        <div className={S["content-item"]}>
                          <span>{year}</span>
                          <a href={link} target="_blank">
                            {title}
                          </a>
                        </div>
                        <button
                          onClick={(e) => {
                            e.preventDefault();
                            field.onChange(
                              contentList.filter((_, i) => index !== i)
                            );
                          }}
                        >
                          {!isDetail && <DeleteIcon />}
                        </button>
                      </div>
                    ))}
                    {!isDetail && (
                      <AddYearTitleLinkList
                        setValue={(v) => field.onChange([...contentList, v])}
                      />
                    )}
                  </>
                );
              }}
            />
          </LabelWrap>
          <LabelWrap dir="column" label="Education" full>
            <Controller
              name="education"
              render={({ field }) => {
                const contentList: ArtistFormType["education"] = field.value;
                return isDetail && !contentList.length ? (
                  <EmptyText />
                ) : (
                  <>
                    {contentList?.map(
                      ({ startYear, endYear, title }, index) => (
                        <div key={`${title}-${index}`} className={S["content"]}>
                          <div className={S["content-item"]}>
                            <span>
                              {startYear} ~ {endYear}
                            </span>
                            <p>{title}</p>
                          </div>
                          <button
                            onClick={(e) => {
                              e.preventDefault();
                              field.onChange(
                                contentList.filter((_, i) => index !== i)
                              );
                            }}
                          >
                            {!isDetail && <DeleteIcon />}
                          </button>
                        </div>
                      )
                    )}
                    {!isDetail && (
                      <AddRangeTitleList
                        setValue={(v) => field.onChange([...contentList, v])}
                      />
                    )}
                  </>
                );
              }}
            />
          </LabelWrap>
          <LabelWrap dir="column" label="Awards" full>
            <Controller
              name="awards"
              render={({ field }) => {
                const contentList: ArtistFormType["awards"] = field.value;
                return isDetail && !contentList.length ? (
                  <EmptyText />
                ) : (
                  <>
                    {contentList?.map(({ year, title }, index) => (
                      <div key={`${title}-${index}`} className={S["content"]}>
                        <div className={S["content-item"]}>
                          <span>{year}</span>
                          <p>{title}</p>
                        </div>
                        <button
                          onClick={(e) => {
                            e.preventDefault();
                            field.onChange(
                              contentList.filter((_, i) => index !== i)
                            );
                          }}
                        >
                          {!isDetail && <DeleteIcon />}
                        </button>
                      </div>
                    ))}
                    {!isDetail && (
                      <AddYearTitleList
                        setValue={(v) => field.onChange([...contentList, v])}
                      />
                    )}
                  </>
                );
              }}
            />
          </LabelWrap>
          <LabelWrap dir="column" label="Collections">
            <Controller
              name="collection"
              control={control}
              render={({ field, fieldState }) =>
                isDetail && !field.value ? (
                  <EmptyText />
                ) : (
                  <TextAreaInput
                    customClass={S["collection"]}
                    value={field.value}
                    onChange={(v) => field.onChange(v)}
                    error={fieldState.error?.message}
                    placeholder={isDetail ? "" : "내용을 입력해 주세요."}
                    readOnly={isDetail}
                  />
                )
              }
            />
          </LabelWrap>
          <LabelWrap dir="column" label="Literature" full>
            <Controller
              name="literature"
              render={({ field }) => {
                const contentList: ArtistFormType["literature"] = field.value;
                return isDetail && !contentList.length ? (
                  <EmptyText />
                ) : (
                  <>
                    {contentList?.map(({ year, title, link }, index) => (
                      <div key={`${title}-${index}`} className={S["content"]}>
                        <div className={S["content-item"]}>
                          <span>{year}</span>
                          <a href={link} target="_blank">
                            {title}
                          </a>
                        </div>
                        <button
                          onClick={(e) => {
                            e.preventDefault();
                            field.onChange(
                              contentList.filter((_, i) => index !== i)
                            );
                          }}
                        >
                          {!isDetail && <DeleteIcon />}
                        </button>
                      </div>
                    ))}
                    {!isDetail && (
                      <AddYearTitleLinkList
                        setValue={(v) => field.onChange([...contentList, v])}
                      />
                    )}
                  </>
                );
              }}
            />
          </LabelWrap>
          <LabelWrap dir="column" label="SoloExhibitions" full>
            <Controller
              name="soloExhibitions"
              render={({ field }) => {
                const contentList: ArtistFormType["soloExhibitions"] =
                  field.value;
                return isDetail && !contentList.length ? (
                  <EmptyText />
                ) : (
                  <>
                    {contentList?.map(({ year, title }, index) => (
                      <div key={`${title}-${index}`} className={S["content"]}>
                        <div className={S["content-item"]}>
                          <span>{year}</span>
                          <p>{title}</p>
                        </div>
                        <button
                          onClick={(e) => {
                            e.preventDefault();
                            field.onChange(
                              contentList.filter((_, i) => index !== i)
                            );
                          }}
                        >
                          {!isDetail && <DeleteIcon />}
                        </button>
                      </div>
                    ))}
                    {!isDetail && (
                      <AddYearTitleList
                        setValue={(v) => field.onChange([...contentList, v])}
                      />
                    )}
                  </>
                );
              }}
            />
          </LabelWrap>
          <LabelWrap dir="column" label="SelectedExhibitions" full>
            <Controller
              name="selectedExhibitions"
              render={({ field }) => {
                const contentList: ArtistFormType["selectedExhibitions"] =
                  field.value;
                return isDetail && !contentList.length ? (
                  <EmptyText />
                ) : (
                  <>
                    {contentList?.map(({ year, title }, index) => (
                      <div key={`${title}-${index}`} className={S["content"]}>
                        <div className={S["content-item"]}>
                          <span>{year}</span>
                          <p>{title}</p>
                        </div>
                        <button
                          onClick={(e) => {
                            e.preventDefault();
                            field.onChange(
                              contentList.filter((_, i) => index !== i)
                            );
                          }}
                        >
                          {!isDetail && <DeleteIcon />}
                        </button>
                      </div>
                    ))}
                    {!isDetail && (
                      <AddYearTitleList
                        setValue={(v) => field.onChange([...contentList, v])}
                      />
                    )}
                  </>
                );
              }}
            />
          </LabelWrap>
          <LabelWrap dir="column" label="Biennials" full>
            <Controller
              name="biennials"
              render={({ field }) => {
                const contentList: ArtistFormType["biennials"] = field.value;
                return isDetail && !contentList.length ? (
                  <EmptyText />
                ) : (
                  <>
                    {contentList?.map(({ year, title }, index) => (
                      <div key={`${title}-${index}`} className={S["content"]}>
                        <div className={S["content-item"]}>
                          <span>{year}</span>
                          <p>{title}</p>
                        </div>
                        <button
                          onClick={(e) => {
                            e.preventDefault();
                            field.onChange(
                              contentList.filter((_, i) => index !== i)
                            );
                          }}
                        >
                          {!isDetail && <DeleteIcon />}
                        </button>
                      </div>
                    ))}
                    {!isDetail && (
                      <AddYearTitleList
                        setValue={(v) => field.onChange([...contentList, v])}
                      />
                    )}
                  </>
                );
              }}
            />
          </LabelWrap>

          <div className={S["handler"]}>
            {/* {type === "DETAIL" && (
            <>
              <Button
                width="160px"
                type="LINE"
                text="삭제"
                color="ERROR"
                onClick={() =>
                  Modal.confirm({
                    title: "아티스트를 삭제합니다.",
                    confirmBtn: "삭제",
                    onConfirm: () => {
                      artistId && deleteMutate.mutate(bannerId);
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
          )} */}
            {type === "CREATE" && (
              <>
                <RegistCancelBtn control={control} disabled={isPending} />
                <Button
                  width="160px"
                  type="FILL"
                  submit
                  text="아티스트 등록"
                  disabled={isPending}
                />
              </>
            )}
            {/* {type === "MODIFY" && (
              <>
                <RegistCancelBtn control={control} />
                <RegistCancelBtn control={control} detailData={detailData} />
                <Button width="160px" type="FILL" submit text="수정 완료" />
              </>
            )} */}
          </div>
        </div>
      </form>
    </FormProvider>
  );
};

export default ArtistRegist;

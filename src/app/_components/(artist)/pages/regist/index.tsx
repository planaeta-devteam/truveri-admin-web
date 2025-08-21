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
import {
  CloseIcon,
  DeleteIcon,
  EmptyPhotoIcon,
  LinkIcon,
  UploadIcon,
} from "@icons/index";

import Calendar from "@/app/_components/common/calender";
import CheckBox from "@/app/_components/common/checkBox";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  CreateArtistParamsType,
  createArtist,
  deleteArtist,
  getArtistDetail,
  updateArtist,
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
import { checkFileSize, parseJSONString, setJSONString } from "@/utils/handler";
import { setProtocol } from "@/utils/format";
import REGEX from "@/utils/regex";
import { uploadFile } from "@/service/common";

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
      queryClient.invalidateQueries({
        queryKey: [APIS.ARTIST_SEARCH.queryKey],
      });
      router.push("/artist");
    },
  });

  const { mutate: updateMutate } = useMutation({
    mutationFn: ({ id, data }: { id: number; data: CreateArtistParamsType }) =>
      updateArtist(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [APIS.ARTIST_LIST.queryKey] });
      queryClient.invalidateQueries({
        queryKey: [APIS.ARTIST_DETAIL.queryKey],
      });
      queryClient.invalidateQueries({
        queryKey: [APIS.ARTIST_SEARCH.queryKey],
      });
      queryClient.invalidateQueries({
        queryKey: [APIS.DIGITALCARD_DETAIL.queryKey],
      });
      router.back();
    },
  });

  const { mutate: deleteMutate } = useMutation({
    mutationFn: (id: number) => deleteArtist(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [APIS.ARTIST_LIST.queryKey] });
      router.push("/artist");
    },
  });

  const { handleSubmit, control, reset, setError } = methods;

  useEffect(() => {
    if (!detailData) return;
    if (type === "CREATE") return;

    const setData: ArtistFormType = {
      name: detailData.name,
      nameEn: detailData.nameEn || "",
      nameEtc: detailData.nameEtc || "",
      birthDate: detailData.birthDate,
      deathDate:
        detailData.deathDate === "활동중" ? null : detailData.deathDate,
      nationality: { id: detailData.nationality, name: detailData.nationality },
      // email: detailData.email || "",
      // snsAdress: detailData.snsAdress || "",
      artistPhoto: detailData.artistPhoto,
      youtubeUrl: parseJSONString(detailData.youtubeUrl) || [],
      education: parseJSONString(detailData.education) || [],
      careerSummary: parseJSONString(detailData.careerSummary) || [],
      awards: parseJSONString(detailData.awards) || [],
      collection: detailData.collection || "",
      literature: parseJSONString(detailData.literature) || [],
      soloExhibitions: parseJSONString(detailData.soloExhibitions) || [],
      selectedExhibitions:
        parseJSONString(detailData.selectedExhibitions) || [],
      biennials: parseJSONString(detailData.biennials) || [],
    };

    reset(setData);
  }, [type, detailData]);

  const validateRegex = (data: ArtistFormType) => {
    let errMsg = "";
    if (data.nameEn && !REGEX.ONLY_EN.test(data.nameEn)) {
      errMsg = "영문 작품명은 영어,숫자,특수문자만 가능합니다";
      setError(
        "nameEn",
        {
          type: "pattern",
          message: errMsg,
        },
        {
          shouldFocus: true,
        }
      );
      Toast({ title: errMsg });
    }
    if (data.nameEtc && !REGEX.ONLY_CJK.test(data.nameEtc)) {
      errMsg = "한자 작품명은 한자만 가능합니다";
      setError(
        "nameEtc",
        {
          type: "pattern",
          message: errMsg,
        },
        {
          shouldFocus: true,
        }
      );
      Toast({ title: errMsg });
    }

    return !errMsg;
  };

  const onSubmit: SubmitHandler<ArtistFormType> = (data) => {
    if (!validateRegex(data)) return;
    Modal.confirm({
      title: "아티스트 등록",
      content: "등록하시겠습니까?",
      onConfirm: async () => {
        try {
          const setData: CreateArtistParamsType = {
            name: data.name,
            nameEn: data.nameEn || null,
            nameEtc: data.nameEtc || null,
            birthDate: format(data.birthDate, "yyyy"),
            deathDate: data.deathDate
              ? format(data.deathDate, "yyyy")
              : "활동중",
            nationality: data.nationality.id,
            // email: data.email || null,
            // snsAdress: data.snsAdress || null,
            youtubeUrl: setJSONString(data.youtubeUrl),
            education: setJSONString(data.education),
            careerSummary: setJSONString(data.careerSummary),
            awards: setJSONString(data.awards),
            collection: data.collection || null,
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
          } else {
            setData.artistPhoto = null;
          }

          mutate(setData);
        } catch (err) {
          Toast({ title: "등록 실패" });
        } finally {
        }
      },
    });
  };
  const onModify: SubmitHandler<ArtistFormType> = async (data) => {
    if (!artistId) return;
    if (!validateRegex(data)) return;

    try {
      const newData: CreateArtistParamsType = {
        name: data.name,
        nameEn: data.nameEn || null,
        nameEtc: data.nameEtc || null,
        birthDate: format(data.birthDate, "yyyy"),
        deathDate: data.deathDate ? format(data.deathDate, "yyyy") : "활동중",
        nationality: data.nationality.id,
        // email: data.email || null,
        // snsAdress: data.snsAdress || null,
        youtubeUrl: setJSONString(data.youtubeUrl),
        education: setJSONString(data.education),
        careerSummary: setJSONString(data.careerSummary),
        awards: setJSONString(data.awards),
        collection: data.collection || null,
        literature: setJSONString(data.literature),
        soloExhibitions: setJSONString(data.soloExhibitions),
        selectedExhibitions: setJSONString(data.selectedExhibitions),
        biennials: setJSONString(data.biennials),
      };

      if (data.artistPhoto instanceof File) {
        const uploadData = await uploadFile(data.artistPhoto);
        newData.artistPhoto = uploadData.url;
      } else if (typeof data.artistPhoto === "string") {
        newData.artistPhoto = data.artistPhoto;
      } else {
        newData.artistPhoto = null;
      }

      Modal.confirm({
        title: "아티스트 수정",
        onConfirm: () => {
          updateMutate({ id: artistId, data: newData });
        },
      });
    } catch (err) {
      console.error(":: CUSTOM_ERROR :: 아티스트 수정\n" + err);
    }
  };

  return (
    <FormProvider {...methods}>
      <form
        className={S["form"]}
        onKeyDown={(e) => {
          const target = e.target as HTMLElement;
          if (e.key === "Enter" && target.tagName === "INPUT") {
            e.preventDefault();
          }
        }}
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
                      return "아티스트명을 입력해 주세요";
                    }
                    return true;
                  },
                }}
                render={({ field, fieldState }) => (
                  <TextInput
                    {...field}
                    error={fieldState.error?.message}
                    placeholder="아티스트명을 입력해 주세요"
                    readOnly={isDetail}
                  />
                )}
              />
              <Controller
                name="nameEn"
                control={control}
                render={({ field, fieldState }) =>
                  isDetail && !field.value ? (
                    <EmptyText text="등록된 영문명이 없습니다" />
                  ) : (
                    <TextInput
                      {...field}
                      onChange={(v) => {
                        if (!REGEX.ONLY_EN.test(v)) {
                          const errMsg =
                            "영문명은 영어,숫자,특수문자만 가능합니다";
                          setError(
                            "nameEn",
                            {
                              type: "pattern",
                              message: errMsg,
                            },
                            {
                              shouldFocus: true,
                            }
                          );
                          Toast({ title: errMsg });
                        } else {
                          field.onChange(v);
                        }
                      }}
                      error={fieldState.error?.message}
                      placeholder={
                        isDetail ? "" : "아티스트 영문명을 입력해 주세요(선택)"
                      }
                      readOnly={isDetail}
                    />
                  )
                }
              />
              <Controller
                name="nameEtc"
                control={control}
                render={({ field, fieldState }) =>
                  isDetail && !field.value ? (
                    <EmptyText text="등록된 한문명이 없습니다" />
                  ) : (
                    <TextInput
                      {...field}
                      onChange={(v) => {
                        if (!REGEX.ONLY_CJK.test(v)) {
                          const errMsg = "한문명은 한자만 가능합니다";
                          setError(
                            "nameEtc",
                            {
                              type: "pattern",
                              message: errMsg,
                            },
                            {
                              shouldFocus: true,
                            }
                          );
                          Toast({ title: errMsg });
                        } else {
                          field.onChange(v);
                        }
                      }}
                      error={fieldState.error?.message}
                      placeholder={
                        isDetail ? "" : "아티스트 한문명을 입력해 주세요(선택)"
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
                    setFile={(file) => {
                      const passedSize = checkFileSize(file.size, 100);
                      if (!passedSize) return;
                      field.onChange(file);
                    }}
                    readonly={isDetail}
                    error={!!fieldState.error?.message}
                  >
                    <div className={S["thumbnailEmpty"]}>
                      {isDetail ? (
                        <>
                          <EmptyPhotoIcon width={120} height={120} />
                          <p>등록된 이미지가 없습니다</p>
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
              label="Date of Birth"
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
                        return "생연도를 입력해 주세요";
                      }
                      return true;
                    },
                  }}
                  render={({ field, fieldState }) => (
                    <>
                      <Calendar
                        name="birthDate"
                        date={field.value}
                        setDate={(v) => field.onChange(v)}
                        maxDate={new Date()}
                        error={!!fieldState.error?.message}
                        dateFormat="yyyy"
                        placeholder="YYYY"
                        showYearPicker
                        readOnly={isDetail}
                      />
                    </>
                  )}
                />
                ~
                <Controller
                  name="deathDate"
                  rules={{
                    validate: (value) => {
                      if (value !== null && !value) {
                        return "사망연도를 입력해 주세요";
                      }
                      return true;
                    },
                  }}
                  render={({ field, fieldState }) => {
                    const checked = field.value === null;

                    return (
                      <>
                        <Calendar
                          name="deathDate"
                          date={field.value}
                          setDate={(v) => field.onChange(v)}
                          error={!!fieldState.error?.message}
                          dateFormat="yyyy"
                          placeholder={checked ? "활동중" : "YYYY"}
                          disabled={!isDetail && checked}
                          showYearPicker
                          readOnly={isDetail}
                        />
                      </>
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
                      return "국적을 선택해 주세요";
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
                    ref={field.ref}
                  />
                )}
              />
            </LabelWrap>
          </div>
          {/* <div className={S["row"]}>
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
                      placeholder={isDetail ? "" : "이메일을 입력해 주세요"}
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
                      placeholder={isDetail ? "" : "SNS를 입력해 주세요"}
                      readOnly={isDetail}
                    />
                  )
                }
              />
            </LabelWrap>
          </div> */}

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
                            <p className={S["year"]}>
                              <span>{startYear}</span>~<span>{endYear}</span>
                            </p>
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
                            {!isDetail && <CloseIcon width={18} height={18} />}
                          </button>
                        </div>
                      )
                    )}
                    {!isDetail && (
                      <AddRangeTitleList
                        placeholder={{ title: "학력사항을 입력해 주세요" }}
                        setValue={(v) => field.onChange([...contentList, v])}
                      />
                    )}
                  </>
                );
              }}
            />
          </LabelWrap>
          <LabelWrap dir="column" label="Professional Experience" full>
            <Controller
              name="careerSummary"
              render={({ field }) => {
                const contentList: ArtistFormType["careerSummary"] =
                  field.value;

                return isDetail && !contentList.length ? (
                  <EmptyText />
                ) : (
                  <>
                    {contentList?.map(
                      ({ startYear, endYear, title }, index) => (
                        <div key={`${title}-${index}`} className={S["content"]}>
                          <div className={S["content-item"]}>
                            <p className={S["year"]}>
                              <span>{startYear}</span>~<span>{endYear}</span>
                            </p>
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
                            {!isDetail && <CloseIcon width={18} height={18} />}
                          </button>
                        </div>
                      )
                    )}
                    {!isDetail && (
                      <AddRangeTitleList
                        placeholder={{ title: "경력사항을 입력해 주세요" }}
                        setValue={(v) => field.onChange([...contentList, v])}
                      />
                    )}
                  </>
                );
              }}
            />
          </LabelWrap>
          <LabelWrap dir="column" label="Solo Exhibitions" full>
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
                          {!isDetail && <CloseIcon width={18} height={18} />}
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
          <LabelWrap dir="column" label="Group Exhibitions" full>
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
                          {!isDetail && <CloseIcon width={18} height={18} />}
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
          <LabelWrap dir="column" label="Awards, Grants & Fellowship" full>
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
                          {!isDetail && <CloseIcon width={18} height={18} />}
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
                    placeholder={isDetail ? "" : "주요 소장처를 입력해 주세요"}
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
                            <LinkIcon className={S["linkIcon"]} />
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
                          {!isDetail && <CloseIcon width={18} height={18} />}
                        </button>
                      </div>
                    ))}
                    {!isDetail && (
                      <AddYearTitleLinkList
                        placeholder={{ title: "출판물을 입력해 주세요" }}
                        setValue={(v) => field.onChange([...contentList, v])}
                      />
                    )}
                  </>
                );
              }}
            />
          </LabelWrap>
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
                          <a href={setProtocol(link)} target="_blank">
                            <LinkIcon className={S["linkIcon"]} />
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
                          {!isDetail && <CloseIcon width={18} height={18} />}
                        </button>
                      </div>
                    ))}
                    {!isDetail && (
                      <AddYearTitleLinkList
                        placeholder={{
                          title: "작가 관련 영상물을 입력해 주세요",
                        }}
                        setValue={(v) => field.onChange([...contentList, v])}
                      />
                    )}
                  </>
                );
              }}
            />
          </LabelWrap>

          <div className={S["handler"]}>
            {type === "DETAIL" && (
              <>
                {detailData?.deletable && (
                  <Button
                    width="160px"
                    type="LINE"
                    text="삭제"
                    color="ERROR"
                    onClick={() =>
                      Modal.confirm({
                        title: "아티스트를 삭제합니다",
                        content: "정말로 삭제하시겠습니까?",
                        confirmBtn: "삭제",
                        onConfirm: () => {
                          artistId && deleteMutate(artistId);
                        },
                      })
                    }
                  />
                )}
                <Button
                  width="160px"
                  type="FILL"
                  text="수정"
                  onClick={() => router.push(`/artist/modify/${artistId}`)}
                />
              </>
            )}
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
            {type === "MODIFY" && (
              <>
                {/* <RegistCancelBtn control={control} /> */}
                {/* <RegistCancelBtn control={control} detailData={detailData} /> */}
                <Button
                  width="160px"
                  type="LINE"
                  text="취소"
                  onClick={() => router.back()}
                />
                <Button width="160px" type="FILL" submit text="수정 완료" />
              </>
            )}
          </div>
        </div>
      </form>
    </FormProvider>
  );
};

export default ArtistRegist;

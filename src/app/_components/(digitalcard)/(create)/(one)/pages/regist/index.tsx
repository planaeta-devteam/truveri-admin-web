"use client";

import {
  Button,
  FileInput,
  LabelWrap,
  Modal,
  SelectBox,
  TextInput,
} from "@/app/_components/common";
import {
  ART_SIZE_DEFAULT_VALUE,
  DIGITALCARD_FORM_DEFAULT_VALUE,
  ECHO_NAME,
} from "@/constants/digitalcard";
import { DigitalCardFormType, UploadedFileType } from "@/types/form";
import {
  Controller,
  FormProvider,
  SubmitHandler,
  useForm,
} from "react-hook-form";
import S from "./styles.module.scss";
import {
  CloseIcon,
  DeleteIcon,
  EmptyPhotoIcon,
  LinkIcon,
  UploadIcon,
} from "@icons/index";
import DndImgPreview from "../../../../../common/dndImgPreview";
import SearchArtist from "../../searchArtist";
import SelectSize from "../../selectSize";
import { parseJSONString, parseJwt, setJSONString } from "@/utils/handler";
// import SelectPrice from "../../selectPrice";
import { EMAIL_LIST, SELECT_SELF_WORD_OPTION } from "@/constants/form";
import AddYearTitleList from "@/app/_components/common/addYearTitleList";
import {
  CreateDigitalCardDataType,
  ModifyDigitalCardDataType,
  createDigitalCard,
  getDigitalCardDetailAll,
  getEcho,
  getFoxtrot,
  getNameUrlForUploadFile,
  modifyDigitalCard,
} from "@/service/photocard";
import { getServerCookie } from "@/utils/serverCookie";
import EmptyText from "@/app/_components/common/emptyText";
import { useRouter } from "next/navigation";
import AddAditional from "../../addAdditional";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import APIS from "@/utils/apis";
import { useEffect } from "react";
import SelectSizeType from "../../selectSizeType";
import { buildDigitalCardPayload } from "@/utils/digitalCard";
import AddStringList from "@/app/_components/common/addStringList";
import Link from "next/link";
import AddDoubleStringList from "@/app/_components/common/addDoubleStringList";

interface Props {
  digitalCardId?: number;
  type: "DETAIL" | "MODIFY" | "CREATE";
}

const OneRegist = ({ digitalCardId, type }: Props) => {
  const router = useRouter();
  const queryClient = useQueryClient();

  const isDetail = type === "DETAIL";

  const { data: detailData } = useQuery({
    queryKey: [APIS.DIGITALCARD_DETAIL_ALL.queryKey, digitalCardId],
    queryFn: () =>
      digitalCardId ? getDigitalCardDetailAll(digitalCardId) : undefined,
    enabled: !!digitalCardId,
  });

  const { mutate } = useMutation({
    mutationFn: (data: ModifyDigitalCardDataType) =>
      modifyDigitalCard(digitalCardId!, data),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [APIS.DIGITALCARD_DETAIL_ALL.queryKey],
      });
      queryClient.invalidateQueries({
        queryKey: [APIS.DIGITALCARD_DETAIL.queryKey, digitalCardId],
      });
      queryClient.invalidateQueries({
        queryKey: [APIS.DIGITALCARD_EXTRA.queryKey, digitalCardId],
      });
      queryClient.invalidateQueries({
        queryKey: [APIS.DIGITALCARD_HISTORY.queryKey, digitalCardId],
      });
      router.back();
    },
  });

  const methods = useForm<DigitalCardFormType>({
    mode: "onChange",
    defaultValues: DIGITALCARD_FORM_DEFAULT_VALUE,
    shouldFocusError: true,
  });
  const { handleSubmit, control, reset } = methods;

  useEffect(() => {
    if (!detailData) return;
    if (type === "CREATE") return;

    const { extra, artists, ...detail } = detailData;

    const artistList = artists.map((artist) => ({
      id: artist.id,
      name: artist.name,
      nationality: artist.nationality,
      birthDate: artist.birthDate,
      deathDate: artist.deathDate,
    }));

    let sizeType: DigitalCardFormType["sizeType"] = "WH";
    const size = { ...ART_SIZE_DEFAULT_VALUE };

    if (detail.sizeEtc) {
      sizeType = "ETC";
      size.sizeEtc = detail.sizeEtc;
    } else if (detail.sizeDepth) {
      sizeType = "WHD";
      size.sizeDepth = String(detail.sizeDepth);
      size.sizeWidth = String(detail.sizeWidth);
      size.sizeHeight = String(detail.sizeHeight);
    } else {
      size.sizeWidth = String(detail.sizeWidth);
      size.sizeHeight = String(detail.sizeHeight);
    }

    const additionalMediaList = extra.additionalMediaFileNames.map(
      (media, index) => ({
        name: media,
        url: extra.additionalMediaUrls[index],
      })
    );

    // const priceType = extra.priceUsd ? "USD" : "KRW";

    const setData: DigitalCardFormType = {
      title: detail.title || "",
      titleEn: detail.titleEn || "",
      titleEtc: detail.titleEtc || "",
      artistList,
      artType: detail.echoName,
      sizeType,
      size,
      material: detail.material || "",
      productionYear: String(detail.productionYear),
      thumbnailImageFile: {
        url: detail.thumbnailImageUrl,
        name: detail.thumbnailImageFileName,
      },
      workProofFile: {
        url: extra.workProofFileUrl,
        name: extra.workProofFileName,
      },
      workIndexImageFile: {
        url: extra.workIndexImageUrl,
        name: extra.workIndexImageFileName,
      },
      additionalMediaList,
      artWorkVideo: extra.artWorkVideo,
      // contactType: extra.contactType || "",
      // contactValue:
      // EMAIL_LIST.findIndex((email) => email.id === extra.contactValue) < 0
      // ? { ...SELECT_SELF_WORD_OPTION, name: extra.contactValue || "" }
      // : {
      //   id: extra.contactValue || "",
      //   name: extra.contactValue || "",
      // },
      // price: {
      //   type: priceType,
      //   price: (priceType === "KRW" ? extra.price : extra.priceUsd) || 0,
      // },
      // eCatalogFile: {
      //   name: extra.eCatalogFileName,
      //   url: extra.eCatalogUrl,
      // },
      // provenance: parseJSONString(extra.provenance) || [],
    };
    reset(setData);
  }, [type, detailData]);

  const onSubmit: SubmitHandler<DigitalCardFormType> = (data) => {
    Modal.confirm({
      title: "디지털카드 등록",
      onConfirm: async () => {
        try {
          const token = await getServerCookie("accessToken");
          if (!token) throw Error("[ token 가져오기 실패 ]");
          const userIdParse = parseJwt(token);
          const userId = userIdParse?.userId;
          if (!userId)
            throw Error("[ user id 가져오기 실패 ]" + `token : ${token}`);

          if (!data.artType) throw Error(`artType = ${data.artType}`);

          const echoData = await getEcho({ name: data.artType });
          const foxtrotData = await getFoxtrot({
            echoId: echoData.echoId,
            name: data.title,
          });

          const newData = buildDigitalCardPayload(data, {
            mode: "create",
            userId,
            foxtrotId: foxtrotData.id,
            echoName: data.artType,
          }) as CreateDigitalCardDataType;

          await createDigitalCard(newData);
          router.push("/digitalcard");
        } catch (err) {
          console.error(":: CUSTOM_ERROR :: 디지털카드 생성\n" + err);
        }
      },
    });
  };

  const onModify: SubmitHandler<DigitalCardFormType> = async (data) => {
    if (!digitalCardId) throw Error(`id값 없음 = ${digitalCardId}`);
    if (!data.artType) throw Error(`artType = ${data.artType}`);

    try {
      const newData = buildDigitalCardPayload(data, {
        mode: "modify",
        echoName: data.artType,
      }) as ModifyDigitalCardDataType;

      Modal.confirm({
        title: "디지털카드 수정",
        onConfirm: () => {
          mutate(newData);
        },
      });
    } catch (err) {
      console.error(":: CUSTOM_ERROR :: 디지털카드 수정\n" + err);
    }
  };
  return (
    <FormProvider {...methods}>
      <form
        className={S["form"]}
        onSubmit={handleSubmit(type === "CREATE" ? onSubmit : onModify)}
      >
        <div className={S["form-wrap"]}>
          <div className={S["column"]}>
            <LabelWrap label="Artwork Image" dir="column" required>
              <Controller
                name="thumbnailImageFile"
                control={control}
                rules={{
                  validate: (value) => {
                    if (!value) {
                      return "썸네일이미지는 필수입니다.";
                    }
                    return true;
                  },
                }}
                render={({ field, fieldState }) => {
                  const imgFile = field.value as UploadedFileType | null;

                  return (
                    <DndImgPreview
                      setFile={async (imgFile) => {
                        const fileData = await getNameUrlForUploadFile(imgFile);
                        field.onChange(fileData);
                      }}
                      img={imgFile?.url}
                      onDelete={() => field.onChange(null)}
                      readonly={isDetail}
                      zoom
                      error={!!fieldState.error?.message}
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
          </div>
          <div className={S["column"]}>
            <LabelWrap label="Title" dir="column" labelW="80px" full required>
              <div className={S["column"]}>
                <Controller
                  name="title"
                  control={control}
                  rules={{
                    validate: (value) => {
                      if (!value) {
                        return "작품명은 필수입니다.";
                      }
                      return true;
                    },
                  }}
                  render={({ field, fieldState }) => (
                    <TextInput
                      {...field}
                      error={fieldState.error?.message}
                      placeholder="작품명을 입력해 주세요."
                    />
                  )}
                />
                <Controller
                  name="titleEn"
                  control={control}
                  render={({ field }) => (
                    <TextInput
                      {...field}
                      placeholder="작품 영문명을 입력해 주세요.(선택)"
                    />
                  )}
                />
                <Controller
                  name="titleEtc"
                  control={control}
                  render={({ field }) => (
                    <TextInput
                      {...field}
                      placeholder="작품 한문명을 입력해 주세요.(선택)"
                    />
                  )}
                />
              </div>
            </LabelWrap>
          </div>
        </div>
        <div className={S["form-wrap"]}>
          <LabelWrap label="Artist" dir="column" required>
            <Controller
              name="artistList"
              control={control}
              rules={{
                validate: (value) => {
                  if (!value.length) {
                    return "작가는 1명 이상 필수입니다.";
                  }
                  return true;
                },
              }}
              render={({ field, fieldState }) => {
                const value = field.value;

                return (
                  <>
                    <div className={S["artist"]}>
                      <div
                        className={`${S["artist-list"]} ${
                          fieldState.error?.message ? S["error"] : ""
                        }`}
                      >
                        {!!value.length ? (
                          value.map(({ name, birthDate, deathDate }, index) => (
                            <div
                              key={`${name}-${index}`}
                              className={S["artist-item"]}
                            >
                              <p>
                                <span className={S["name"]}>{name}</span>
                                <span className={S["birth"]}>
                                  B.{birthDate} ~ {deathDate}
                                </span>
                              </p>
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.preventDefault();
                                  Modal.confirm({
                                    title: "작가 삭제",
                                    content: `${name} 를 삭제하시겠습니까?`,
                                    onConfirm: () => {
                                      const filterValue = value.filter(
                                        (artist) => name !== artist.name
                                      );
                                      field.onChange(filterValue);
                                    },
                                  });
                                }}
                              >
                                <DeleteIcon />
                              </button>
                            </div>
                          ))
                        ) : (
                          <div className={S["empty"]}>
                            {"선택한 작가가 없습니다."}
                          </div>
                        )}
                      </div>
                      <SearchArtist
                        selectedIds={value.map((v) => v.id)}
                        onSelected={(selected) =>
                          field.onChange([...value, selected])
                        }
                      />
                    </div>
                  </>
                );
              }}
            />
          </LabelWrap>
        </div>
        <div className={S["form-wrap"]}>
          <LabelWrap label="Type of Art" dir="column" required>
            <Controller
              name="artType"
              control={control}
              rules={{
                validate: (value) => {
                  if (!value) {
                    return "작품타입은 필수입니다.";
                  }
                  return true;
                },
              }}
              render={({ field, fieldState }) => {
                return (
                  <div className={S["artType"]}>
                    {Object.entries(ECHO_NAME).map(([key, value]) => (
                      <button
                        key={key}
                        ref={field.ref}
                        type="button"
                        className={`${
                          fieldState.error?.message ? S["error"] : ""
                        } ${field.value === key ? S["active"] : ""}`}
                        onClick={() => field.onChange(key)}
                      >
                        {value}
                      </button>
                    ))}
                  </div>
                );
              }}
            />
          </LabelWrap>
          <LabelWrap label="Materials" dir="column" required>
            <Controller
              name="material"
              rules={{
                validate: (value) => {
                  if (!value) return "재료는 필수입니다.";
                  return true;
                },
              }}
              render={({ field, fieldState }) => {
                return (
                  <TextInput
                    {...field}
                    error={fieldState.error?.message}
                    placeholder="사용 재료를 입력해 주세요."
                  />
                );
              }}
            />
          </LabelWrap>
          <LabelWrap label="Size" dir="column" required>
            <Controller
              name="sizeType"
              render={({ field }) => {
                const type = field.value;
                return (
                  <SelectSizeType
                    type={type}
                    selectType={(selected) => {
                      field.onChange(selected);
                    }}
                  />
                );
              }}
            />
            <SelectSize />
          </LabelWrap>
          <LabelWrap label="Year" dir="column" required>
            <Controller
              name="productionYear"
              rules={{
                validate: (value) => {
                  if (!value) return "년도는 필수입니다.";
                  if (value.length < 4) return "YYYY형식에 맞지않습니다.";
                  return true;
                },
              }}
              render={({ field, fieldState }) => {
                return (
                  <TextInput
                    {...field}
                    onlyNumber
                    error={fieldState.error?.message}
                    maxLength={4}
                    placeholder="YYYY"
                  />
                );
              }}
            />
          </LabelWrap>
        </div>
        <div className={S["form-wrap"]}>
          <LabelWrap label="Artwork Image Additional" dir="column">
            <AddAditional />
          </LabelWrap>
          <LabelWrap label="Artwork Video" dir="column">
            <Controller
              name="artWorkVideo"
              render={({ field }) => {
                const contentList =
                  field.value as DigitalCardFormType["artWorkVideo"];
                return (
                  <>
                    {contentList?.map((content, index) => (
                      <div key={`${content}-${index}`} className={S["content"]}>
                        <div className={S["content-item"]}>
                          <Link href={content} target="_blank">
                            <LinkIcon className={S["linkIcon"]} />
                            {content}
                          </Link>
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
                    <AddStringList
                      placeholder="작품 영상 URL을 입력해주세요."
                      setValue={(v) => field.onChange([...contentList, v])}
                    />
                  </>
                );
              }}
            />
          </LabelWrap>
          <LabelWrap label="Authenticity Guarantee" dir="column">
            <Controller
              name="workProofFile"
              render={({ field }) => {
                const file =
                  field.value as DigitalCardFormType["workProofFile"];
                return (
                  <FileInput
                    {...field}
                    id={field.name}
                    value={file?.name || ""}
                    accept="image/*"
                    placeholder="작품보증서 발행기관의 사업자등록증 이미지를 업로드해주세요."
                    readOnly={isDetail}
                    onDelete={() => field.onChange(null)}
                    onChange={async (imgFile) => {
                      const fileData = await getNameUrlForUploadFile(
                        imgFile as File
                      );
                      field.onChange(fileData);
                    }}
                  />
                );
              }}
            />
          </LabelWrap>
          <LabelWrap label="Artwork Invoice" dir="column">
            <Controller
              name="workIndexImageFile"
              render={({ field }) => {
                const file =
                  field.value as DigitalCardFormType["workIndexImageFile"];
                return (
                  <FileInput
                    {...field}
                    id={field.name}
                    value={file?.name || ""}
                    accept="image/*"
                    placeholder="이미지 업로드"
                    readOnly={isDetail}
                    onDelete={() => field.onChange(null)}
                    onChange={async (imgFile) => {
                      const fileData = await getNameUrlForUploadFile(
                        imgFile as File
                      );
                      field.onChange(fileData);
                    }}
                  />
                );
              }}
            />
          </LabelWrap>
          {/* <LabelWrap label="Contact" dir="column">
            <div className={S["contact"]}>
              <Controller
                name="contactType"
                render={({ field }) => {
                  return <TextInput {...field} placeholder="example" />;
                }}
              />
              <span className={S["at"]}>@</span>
              <Controller
                name="contactValue"
                render={({ field }) => {
                  return (
                    <SelectBox
                      options={[...EMAIL_LIST, SELECT_SELF_WORD_OPTION]}
                      selected={field.value}
                      selfValue={
                        <input
                          value={
                            field.value.name === "직접입력"
                              ? ""
                              : field.value.name
                          }
                          placeholder="직접입력"
                          onChange={(e) =>
                            field.onChange({ id: "self", name: e.target.value })
                          }
                        />
                      }
                      onChange={(type) => field.onChange(type)}
                    />
                  );
                }}
              />
            </div>
          </LabelWrap>
          <LabelWrap label="Price" dir="column">
            <Controller
              name="price"
              render={({ field }) => {
                const price: DigitalCardFormType["price"] = field.value;

                return (
                  <SelectPrice {...price} setPrice={(v) => field.onChange(v)} />
                );
              }}
            />
          </LabelWrap>
          <LabelWrap label="E-도록" dir="column">
            <Controller
              name="eCatalogFile"
              render={({ field }) => {
                const pdfFile: DigitalCardFormType["eCatalogFile"] =
                  field.value;
                return (
                  <FileInput
                    {...field}
                    value={pdfFile?.name || ""}
                    id={field.name}
                    accept="application/pdf"
                    placeholder="PDF 업로드"
                    readOnly={isDetail}
                    onDelete={() => field.onChange(null)}
                    onChange={async (file) => {
                      const fileData = await getNameUrlForUploadFile(
                        file as File
                      );
                      field.onChange(fileData);
                    }}
                  />
                );
              }}
            />
          </LabelWrap>
          <LabelWrap label="Artwork Exhibition" dir="column">
            <Controller
              name="provenance"
              render={({ field }) => {
                const contentList: DigitalCardFormType["provenance"] =
                  field.value;

                return isDetail && !contentList.length ? (
                  <EmptyText />
                ) : (
                  <>
                    {contentList?.map(({ year, content }, index) => (
                      <div key={`${content}-${index}`} className={S["content"]}>
                        <div className={S["content-item"]}>
                          <span>{year}</span>
                          <p>{content}</p>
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
                    <AddYearTitleList
                      setValue={(v) =>
                        field.onChange([
                          ...contentList,
                          { year: v.year, content: v.title },
                        ])
                      }
                    />
                  </>
                );
              }}
            />
          </LabelWrap> */}
        </div>
        <div className={S["handler"]}>
          <Button
            width="160px"
            type="LINE"
            text="취소"
            onClick={() => router.back()}
          />
          <Button
            width="160px"
            type="FILL"
            submit
            text={type === "CREATE" ? "디지털카드 등록" : "디지털카드 수정"}
          />
        </div>
      </form>
    </FormProvider>
  );
};

export default OneRegist;

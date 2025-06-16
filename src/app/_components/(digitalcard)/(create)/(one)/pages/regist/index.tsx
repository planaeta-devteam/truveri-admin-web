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
import {
  ArtSizeType,
  DigitalCardFormType,
  UploadedFileType,
} from "@/types/form";
import {
  Controller,
  FormProvider,
  SubmitHandler,
  useForm,
} from "react-hook-form";
import S from "./styles.module.scss";
import { DeleteIcon, EmptyPhotoIcon, UploadIcon } from "@icons/index";
import DndImgPreview from "../../../../../common/dndImgPreview";
import SearchArtist from "../../searchArtist";
import SelectSize from "../../selectSize";
import { parseJwt, setJSONString } from "@/utils/handler";
import SelectPrice from "../../selectPrice";
import { EMAIL_LIST, SELECT_SELF_WORD_OPTION } from "@/constants/form";
import AddYearTitleList from "@/app/_components/common/addYearTitleList";
import {
  CreateDigitalCardDataType,
  createDigitalCard,
  getEcho,
  getFoxtrot,
  getNameUrlForUploadFile,
} from "@/service/photocard";
import { getServerCookie } from "@/utils/serverCookie";
import EmptyText from "@/app/_components/common/emptyText";
import { useRouter } from "next/navigation";
import AddAditional from "../../addAdditional";
import { useQuery } from "@tanstack/react-query";
import APIS from "@/utils/apis";
import { useEffect } from "react";
import SelectSizeType from "../../selectSizeType";

interface Props {
  digitalCardId?: number;
  type: "DETAIL" | "MODIFY" | "CREATE";
}

const OneRegist = ({ digitalCardId, type }: Props) => {
  const isDetail = type === "DETAIL";

  const router = useRouter();

  // const { data: detailData } = useQuery({
  //   queryKey: [APIS.DIGITALCARD_FULL_DETAIL.endpoint, digitalCardId],
  //   queryFn: () => {},
  // });

  const methods = useForm<DigitalCardFormType>({
    mode: "onChange",
    defaultValues: DIGITALCARD_FORM_DEFAULT_VALUE,
    shouldFocusError: true,
  });
  const { handleSubmit, control, reset, getValues, formState } = methods;

  console.log("에러!!", formState.errors);

  // useEffect(() => {
  //   if (!detailData) return;
  //   if (type === "CREATE") return;

  //   // const setData: DigitalCardFormType = {
  //   //   title: "",
  //   //   titleEn: "",
  //   //   titleEtc: "",
  //   //   artistList: [],
  //   //   artType: null,
  //   //   size: ART_SIZE_DEFAULT_VALUE,
  //   //   material: "",
  //   //   productionYear: "",
  //   //   thumbnailImageFile: null,
  //   //   workProofFile: null,
  //   //   workIndexImageFile: null,
  //   //   additionalMediaList: [],
  //   //   eCatalogFile: null,
  //   //   price: {
  //   //     type: "KRW" as PriceType,
  //   //     price: 0,
  //   //   },
  //   //   provenance: [],
  //   //   contactType: "",
  //   //   contactValue: SELECT_SELF_WORD_OPTION, // @ 뒤에
  //   // };
  //   // reset(setData);
  // }, [type]);

  const onSubmit: SubmitHandler<DigitalCardFormType> = async (data) => {
    console.log("---data ::", data);
    try {
      const token = await getServerCookie("accessToken");
      if (!token) throw Error("[ token 가져오기 실패 ]");
      const userIdParse = parseJwt(token);
      const userId = userIdParse?.userId;
      if (!userId)
        throw Error("[ user id 가져오기 실패 ]" + `token : ${token}`);

      if (!data.artType) throw Error();

      const echoData = await getEcho({ name: data.artType });
      const foxtrotData = await getFoxtrot({
        echoId: echoData.echoId,
        name: data.title,
      });

      const setData = { ...data };

      const additionalMediaUrls = [];
      const additionalMediaFileNames = [];

      for (const media of setData.additionalMediaList) {
        additionalMediaUrls.push(media.url);
        additionalMediaFileNames.push(media.name);
      }

      const setSizeFormat = <T extends DigitalCardFormType["size"]>(
        type: DigitalCardFormType["sizeType"],
        size: T
      ): {
        sizeWidth: number | null;
        sizeHeight: number | null;
        sizeDepth: number | null;
        sizeEtc: string;
      } => {
        if (type === "WH") {
          return {
            sizeWidth: Number(size.sizeWidth),
            sizeHeight: Number(size.sizeHeight),
            sizeDepth: null,
            sizeEtc: "",
          };
        }
        if (type === "WHD") {
          return {
            sizeWidth: Number(size.sizeWidth),
            sizeHeight: Number(size.sizeHeight),
            sizeDepth: Number(size.sizeDepth),
            sizeEtc: "",
          };
        }

        return {
          sizeWidth: null,
          sizeHeight: null,
          sizeDepth: null,
          sizeEtc: size.sizeEtc,
        };
      };

      const setPrice = (
        price: DigitalCardFormType["price"]
      ): { price: number | null; priceUsd: number | null } => {
        if (price.type === "KRW") {
          return {
            price: price.price,
            priceUsd: null,
          };
        } else {
          return {
            price: null,
            priceUsd: price.price,
          };
        }
      };

      const { sizeWidth, sizeHeight, sizeDepth, sizeEtc } = setSizeFormat(
        data.sizeType,
        setData.size
      );

      const { price, priceUsd } = setPrice(setData.price);

      const newData: CreateDigitalCardDataType = {
        foxtrotId: foxtrotData.id,
        artistIds: setData.artistList.map((artist) => artist.id),
        userId: userId,
        title: setData.title,
        titleEn: setData.titleEn || "",
        titleEtc: setData.titleEtc || "",
        sizeWidth,
        sizeHeight,
        sizeDepth,
        sizeEtc: sizeEtc || "",
        material: setData.material,
        productionYear: setData.productionYear,
        thumbnailImageUrl: setData.thumbnailImageFile?.url || "",
        thumbnailImageFileName: setData.thumbnailImageFile?.name || "",
        workProofFileUrl: setData.workProofFile?.url || "",
        workProofFileName: setData.workProofFile?.name || "",
        workIndexImageUrl: setData.workIndexImageFile?.url || "",
        workIndexImageFileName: setData.workIndexImageFile?.name || "",
        additionalMediaUrls,
        additionalMediaFileNames,
        eCatalogUrl: setData.eCatalogFile?.url || "",
        eCatalogFileName: setData.eCatalogFile?.name || "",
        price,
        priceUsd,
        provenance: setJSONString(setData.provenance),
        contactType: setData.contactType || "",
        contactValue: setData.contactValue?.name || "",
      };

      console.log("-- 디지털카드 등록 ::", newData);
      // Modal.confirm({
      //   title: "디지털카드 등록",
      //   onConfirm: async () => {
      //     await createDigitalCard(newData);
      //     router.push("/digitalcard");
      //   },
      // });
    } catch (err) {
      console.error("CUSTOM_ERROR ::" + err);
    }
  };
  const onModify = () => {};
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
                  render={({ field, fieldState }) => (
                    <TextInput
                      {...field}
                      placeholder="작품 영문명을 입력해 주세요.(선택)"
                    />
                  )}
                />
                <Controller
                  name="titleEtc"
                  control={control}
                  render={({ field, fieldState }) => (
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
                          value.map(({ name }, index) => (
                            <div
                              key={`${name}-${index}`}
                              className={S["artist-item"]}
                            >
                              <p>{name}</p>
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
          <LabelWrap label="Type of art" dir="column" required>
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
            <Controller
              name="size"
              rules={{
                validate: (value) => {
                  const sizeType = getValues().sizeType;
                  const { sizeWidth, sizeHeight, sizeDepth, sizeEtc } =
                    value as ArtSizeType;

                  if (sizeType === "WH" && (!sizeWidth || !sizeHeight))
                    return "가로,세로는 필수입니다.";
                  if (
                    sizeType === "WHD" &&
                    (!sizeWidth || !sizeHeight || !sizeDepth)
                  )
                    return "가로,세로,높이는 필수입니다.";
                  if (sizeType === "ETC" && !!sizeEtc)
                    return "사이즈는 필수입니다.";

                  return true;
                },
              }}
              render={({ field, fieldState }) => {
                const size = field.value;

                return (
                  <SelectSize
                    size={size}
                    error={!!fieldState.error?.message}
                    setSize={(key, value) => {
                      const newSize = { ...size, [key]: value };
                      field.onChange(newSize);
                    }}
                  />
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
          <LabelWrap label="Artwork 보증서" dir="column">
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
          <LabelWrap label="Artwork 인보이스" dir="column">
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
          <LabelWrap label="Contact" dir="column">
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
          <LabelWrap label="Artwork 추가 이미지/영상" dir="column">
            <AddAditional />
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
          </LabelWrap>
        </div>
        <div className={S["handler"]}>
          <Button width="160px" type="FILL" submit text="취소" />
          <Button width="160px" type="FILL" submit text="디지털카드 등록" />
        </div>
      </form>
    </FormProvider>
  );
};

export default OneRegist;

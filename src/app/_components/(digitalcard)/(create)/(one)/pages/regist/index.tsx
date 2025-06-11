"use client";

import { LabelWrap, Modal, TextInput } from "@/app/_components/common";
import { DIGITALCARD_FORM_DEFAULT_VALUE } from "@/constants/digitalcard";
import { DigitalCardFormType } from "@/types/form";
import { Controller, FormProvider, useForm } from "react-hook-form";
import S from "./styles.module.scss";
import AddArtist from "../../addArtist";
import { DeleteIcon, SelectboxArrowIcon } from "@icons/index";
import DndImage from "../../../../../common/dndImage";
import Image from "next/image";

const OneRegist = () => {
  const methods = useForm<DigitalCardFormType>({
    mode: "onChange",
    defaultValues: DIGITALCARD_FORM_DEFAULT_VALUE,
    shouldFocusError: true,
  });
  const { handleSubmit, control, setValue, clearErrors, reset, getValues } =
    methods;

  return (
    <FormProvider {...methods}>
      <form className={S["form"]}>
        <div className={S["form-wrap"]}>
          <div className={S["column"]}>
            <LabelWrap label="작품 대표이미지" labelW="120px" required />
            <Controller
              name="thumbnailImageFile"
              render={({ field }) => {
                const imgFile = field.value as File | null;

                return (
                  <DndImage
                    setImage={field.onChange}
                    customClass={S["thumbnail"]}
                    img={imgFile ? URL.createObjectURL(imgFile) : undefined}
                    onDelete={() => field.onChange(null)}
                  />
                );
              }}
            />
          </div>
          <div className={S["column"]}>
            <LabelWrap label="작품명" labelW="80px" full required>
              <Controller
                name="title"
                control={control}
                render={({ field, fieldState }) => (
                  <TextInput {...field} placeholder="작품명을 입력해 주세요." />
                )}
              />
            </LabelWrap>
            <LabelWrap label="" labelW="80px" full>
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
            </LabelWrap>
            <LabelWrap label="" labelW="80px" full>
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
            </LabelWrap>
          </div>
        </div>
        <div className={S["form-wrap"]}>
          <Controller
            name="artistList"
            control={control}
            rules={{
              validate: (value) => {
                const values = getValues();
                if (!values.artistList.length) {
                  return "작가는 1명 이상 필수입니다.";
                }
                return true;
              },
            }}
            render={({ field }) => {
              const value = field.value;
              return (
                <>
                  <LabelWrap label="작가등록" dir="column">
                    {!!value.length && (
                      <div className={S["artistList"]}>
                        {value.map(({ name }, index) => (
                          <div key={`${name}-${index}`} className={S["artist"]}>
                            <p>작가명 : {name} </p>
                            <button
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
                        ))}
                      </div>
                    )}
                  </LabelWrap>
                  <AddArtist
                    onAdd={(newArtist) => {
                      const nextValue = [...value, newArtist];
                      field.onChange(nextValue);
                    }}
                  />
                </>
              );
            }}
          />
        </div>
      </form>
    </FormProvider>
  );
};

export default OneRegist;

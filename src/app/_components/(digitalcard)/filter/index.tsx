"use client";

import {
  DIGITALCARD_FILTER_DEFAULT_VALUE,
  DIGITALCARD_SEARCH_TYPE_FILTER,
} from "@/constants/filter";
import SelectBox from "../../common/selectBox";
import S from "./styles.module.scss";
import { useState } from "react";
import { TextInput } from "../../common/input";
import LabelWrap from "../../common/labelWrap";
import {
  Controller,
  FormProvider,
  SubmitHandler,
  useForm,
} from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { DigitalcardFilterType, digitalcardFilterSchema } from "@/types/filter";
import Button from "../../common/button";
import DateInput from "../dateInput";

type FilterState = {
  type: (typeof DIGITALCARD_SEARCH_TYPE_FILTER)[0];
  search: string;
  startDate: Date | null;
  endDate: Date | null;
};

const DigitalCardFilter = () => {
  const methods = useForm<DigitalcardFilterType>({
    mode: "onChange",
    resolver: zodResolver(digitalcardFilterSchema),
    defaultValues: DIGITALCARD_FILTER_DEFAULT_VALUE,
    shouldFocusError: true,
  });

  const { handleSubmit, control, setValue, clearErrors, reset } = methods;

  const onSubmit: SubmitHandler<DigitalcardFilterType> = (data) => {
    console.log("---data::", data);
  };

  return (
    <FormProvider {...methods}>
      <form className={S.filterContainer} onSubmit={handleSubmit(onSubmit)}>
        <div className={S.row}>
          <Controller
            name="type"
            control={control}
            render={({ field }) => (
              <SelectBox
                options={DIGITALCARD_SEARCH_TYPE_FILTER}
                selected={field.value}
                labelKey="type"
                onChange={field.onChange}
                width="300px"
              />
            )}
          />
          <Controller
            name="search"
            control={control}
            render={({ field }) => (
              <TextInput
                value={field.value}
                placeholder="검색어를 입력해 주세요."
                onChange={field.onChange}
                icon={
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                      width: "20px",
                      height: "20px",
                      fontSize: "19px",
                      borderRadius: "50%",
                      backgroundColor: "#ddd",
                      color: "#fff",
                    }}
                  >
                    x
                  </div>
                }
              />
            )}
          />
        </div>
        <div className={S.row}>
          <LabelWrap label="생성일자 검색" full>
            <Controller
              name="startDate"
              control={control}
              render={({ field, fieldState }) => (
                <DateInput
                  field={field}
                  type="start"
                  error={fieldState.error?.message}
                />
              )}
            />
            ~
            <Controller
              name="endDate"
              control={control}
              render={({ field, fieldState }) => (
                <DateInput
                  field={field}
                  type="end"
                  error={fieldState.error?.message}
                />
              )}
            />
          </LabelWrap>
        </div>
        <div className={S.handlerWrap}>
          <Button type="LINE" onClick={() => reset()} text="초기화" />
          <Button type="FILL" submit text="검색" />
        </div>
      </form>
    </FormProvider>
  );
};

export default DigitalCardFilter;

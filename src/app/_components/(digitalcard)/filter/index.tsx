"use client";

import {
  DIGITALCARD_FILTER_DEFAULT_VALUE,
  DIGITALCARD_SEARCH_TYPE_FILTER,
} from "@/constants/filter";
import SelectBox from "../../common/selectBox";
import S from "./styles.module.scss";
import { TextInput } from "../../common/input";
import LabelWrap from "../../common/labelWrap";
import {
  Controller,
  FormProvider,
  SubmitHandler,
  useForm,
} from "react-hook-form";
import { DigitalcardFilterType } from "@/types/filter";
import Button from "../../common/button";
import DateInput from "../dateInput";
import { PageSearchParams } from "@/types/params";
import { usePathname, useRouter } from "next/navigation";
import { formatDateTime } from "@/utils/format";
import { useEffect } from "react";

interface Props {
  searchParams?: PageSearchParams;
}
const DigitalCardFilter = ({ searchParams }: Props) => {
  const router = useRouter();
  const pathname = usePathname();

  const setDefaultValue = () => {
    const newVal = { ...DIGITALCARD_FILTER_DEFAULT_VALUE };
    const query = new URLSearchParams(searchParams);
    const searchKeyword = query.get("searchKeyword");
    const searchType = query.get("searchType");
    if (searchKeyword && searchType) {
      newVal.searchKeyword = searchKeyword;
    }
    const startDate = query.get("startDate");
    const endDate = query.get("endDate");
    if (startDate) newVal.startDate = new Date(startDate);
    if (endDate) newVal.endDate = new Date(endDate);

    return newVal;
  };
  const methods = useForm<DigitalcardFilterType>({
    mode: "onChange",
    defaultValues: setDefaultValue(),
    shouldFocusError: true,
  });

  const { handleSubmit, control, reset } = methods;

  const onSubmit: SubmitHandler<DigitalcardFilterType> = (data) => {
    const searchParams = new URLSearchParams();
    if (!!data.searchKeyword) {
      searchParams.set("searchType", data.searchType.id);
      searchParams.set("searchKeyword", data.searchKeyword);
    }

    if (data.startDate) {
      searchParams.set(
        "startDate",
        formatDateTime(data.startDate).formattedDate
      );
    }
    if (data.endDate) {
      searchParams.set("endDate", formatDateTime(data.endDate).formattedDate);
    }

    searchParams.set("page", String(1));

    router.push(pathname + "?" + searchParams);
  };

  const handleReset = () => {
    reset(DIGITALCARD_FILTER_DEFAULT_VALUE);
  };

  useEffect(() => {
    console.log("여기여기");
    // todo : 셀렉트 박스 값 셋팅 해야함
    // reset(searchParams);
  }, [searchParams]);

  return (
    <FormProvider {...methods}>
      <form className={S["filterContainer"]} onSubmit={handleSubmit(onSubmit)}>
        <div className={S["row"]}>
          <Controller
            name="searchType"
            control={control}
            render={({ field }) => (
              <SelectBox
                options={DIGITALCARD_SEARCH_TYPE_FILTER}
                selected={DIGITALCARD_SEARCH_TYPE_FILTER.find(
                  (item) => item.id === field.value.id
                )}
                labelKey="name"
                valueKey="id"
                onChange={field.onChange}
                width="160px"
              />
            )}
          />
          <Controller
            name="searchKeyword"
            control={control}
            render={({ field }) => (
              <TextInput
                value={field.value}
                placeholder="검색어를 입력해 주세요."
                onChange={field.onChange}
              />
            )}
          />
        </div>
        <div className={S["row"]}>
          <LabelWrap label="생성일자 검색" labelW="160px" />
          <div className={S["date-wrap"]}>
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
          </div>
        </div>
        <div className={S["handlerWrap"]}>
          <Button
            type="LINE"
            width="160px"
            color="GRAY"
            onClick={() => handleReset()}
            text="초기화"
          />
          <Button type="FILL" width="160px" submit text="검색" />
        </div>
      </form>
    </FormProvider>
  );
};

export default DigitalCardFilter;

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
import { zodResolver } from "@hookform/resolvers/zod";
import { DigitalcardFilterType, digitalcardFilterSchema } from "@/types/filter";
import Button from "../../common/button";
import DateInput from "../dateInput";
import { PageSearchParams } from "@/types/params";
import { usePathname, useRouter } from "next/navigation";

interface Props {
  searchParams?: PageSearchParams;
}
const DigitalCardFilter = ({ searchParams }: Props) => {
  const router = useRouter();
  const pathname = usePathname();

  const setDefaultValue = () => {
    const newVal = { ...DIGITALCARD_FILTER_DEFAULT_VALUE };
    const query = new URLSearchParams(searchParams);
    const search = query.get("search");
    const searchType = query.get("searchType");
    if (search && searchType) {
      newVal.search = search;
      // newVal.type = DIGITALCARD_SEARCH_TYPE_FILTER[searchType]
    }

    return newVal;
  };
  const methods = useForm<DigitalcardFilterType>({
    mode: "onChange",
    resolver: zodResolver(digitalcardFilterSchema),
    defaultValues: setDefaultValue(),
    shouldFocusError: true,
  });

  const { handleSubmit, control, reset } = methods;

  const onSubmit: SubmitHandler<DigitalcardFilterType> = (data) => {
    console.log("---data::", data);
    const searchParams = new URLSearchParams();
    if (!!data.search) {
      searchParams.set("searchType", String(data.type.id));
      searchParams.set("search", data.search);
    }

    if (data.startDate) {
      searchParams.set("startDate", String(+data.startDate));
    }
    if (data.endDate) {
      searchParams.set("endDate", String(+data.endDate));
    }

    searchParams.set("page", String(1));

    router.push(pathname + "?" + searchParams);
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
                selected={DIGITALCARD_SEARCH_TYPE_FILTER.find(
                  (item) => item.id === field.value.id
                )}
                labelKey="name"
                valueKey="id"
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
          <Button
            type="LINE"
            width="120px"
            onClick={() => reset()}
            text="초기화"
          />
          <Button type="FILL" width="120px" submit text="검색" />
        </div>
      </form>
    </FormProvider>
  );
};

export default DigitalCardFilter;

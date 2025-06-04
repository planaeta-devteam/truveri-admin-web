"use client";

import {
  USER_FILTER_DEFAULT_VALUE,
  USER_GENDER,
  USER_SEARCH_TYPE_FILTER,
} from "@/constants/filter";
import { UserFilterType } from "@/types/filter";
import { PageSearchParams } from "@/types/params";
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
  RadioBtn,
  SelectBox,
  TextInput,
} from "../../common";
import DateInput from "@components/common/dateInputWithForm";
import { formatDateTime } from "@/utils/format";
import { usePathname, useRouter } from "next/navigation";

interface Props {
  searchParams?: PageSearchParams;
}
const UserFilter = ({ searchParams }: Props) => {
  const router = useRouter();
  const pathname = usePathname();

  const setDefaultValue = () => {
    const newVal = { ...USER_FILTER_DEFAULT_VALUE };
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
  const methods = useForm<UserFilterType>({
    mode: "onChange",
    defaultValues: setDefaultValue(),
    shouldFocusError: true,
  });

  const { handleSubmit, control, reset } = methods;

  const onsubmit: SubmitHandler<UserFilterType> = (data) => {
    const searchParams = new URLSearchParams();
    if (!!data.searchKeyword) {
      searchParams.set("searchType", data.searchType.id);
      searchParams.set("searchKeyword", data.searchKeyword);
    }

    searchParams.set("gender", data.gender);

    if (data.startDate) {
      searchParams.set(
        "startDate",
        formatDateTime(data.startDate, "-").formattedDate
      );
    }

    if (data.endDate) {
      searchParams.set(
        "endDate",
        formatDateTime(data.endDate, "-").formattedDate
      );
    }

    searchParams.set("page", String(1));
    router.push(pathname + "?" + searchParams);
  };

  const handleReset = () => {
    reset({
      searchType: USER_SEARCH_TYPE_FILTER[0],
      searchKeyword: "",
      gender: USER_GENDER[0].value,
      startDate: null,
      endDate: null,
    });
  };

  return (
    <FormProvider {...methods}>
      <form className={S["filterContainer"]} onSubmit={handleSubmit(onsubmit)}>
        <div className={S["row"]}>
          <div className={S["row-search"]}>
            <Controller
              name="searchType"
              control={control}
              render={({ field }) => (
                <SelectBox
                  options={USER_SEARCH_TYPE_FILTER}
                  selected={USER_SEARCH_TYPE_FILTER.find(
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
        </div>
        <div className={S["row"]}>
          <div className={S["row-gender"]}>
            <LabelWrap label="성별" labelW="120px" />
            {USER_GENDER.map((item, index) => (
              <Controller
                key={index}
                name="gender"
                control={control}
                render={({ field }) => (
                  <RadioBtn
                    id={`isGender-${item.value}`}
                    label={item.name}
                    value={item.value}
                    name={field.name}
                    onChange={(val) => field.onChange(val)}
                    selected={field.value}
                  />
                )}
              />
            ))}
          </div>
          <div className={S["row-date"]}>
            <LabelWrap label="가입일자" labelW="120px" />
            <div className={S["row-date-gap"]}>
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

export default UserFilter;

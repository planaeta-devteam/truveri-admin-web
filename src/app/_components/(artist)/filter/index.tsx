"use client";

import { ARTIST_FILTER_DEFAULT_VALUE } from "@/constants/filter";
import S from "./styles.module.scss";
import { TextInput } from "../../common/input";
import {
  Controller,
  FormProvider,
  SubmitHandler,
  useForm,
} from "react-hook-form";
import { ArtistFilterType } from "@/types/filter";
import Button from "../../common/button";
import { PageSearchParams } from "@/types/params";
import { usePathname, useRouter } from "next/navigation";

interface Props {
  searchParams?: PageSearchParams;
}
const ArtistFilter = ({ searchParams }: Props) => {
  const router = useRouter();
  const pathname = usePathname();

  const setDefaultValue = () => {
    const newVal = { ...ARTIST_FILTER_DEFAULT_VALUE };
    const query = new URLSearchParams(searchParams);
    const artistName = query.get("artistName");
    if (artistName) {
      newVal.artistName = artistName;
    }

    return newVal;
  };
  const methods = useForm<ArtistFilterType>({
    mode: "onChange",
    defaultValues: setDefaultValue(),
    shouldFocusError: true,
  });

  const { handleSubmit, control, reset } = methods;

  const onSubmit: SubmitHandler<ArtistFilterType> = (data) => {
    const searchParams = new URLSearchParams();
    if (!!data.artistName) {
      searchParams.set("artistName", data.artistName);
    }
    searchParams.set("page", String(1));

    router.push(pathname + "?" + searchParams);
  };

  const handleReset = () => {
    reset(ARTIST_FILTER_DEFAULT_VALUE);
  };

  return (
    <FormProvider {...methods}>
      <form className={S["filterContainer"]} onSubmit={handleSubmit(onSubmit)}>
        <div className={S["row"]}>
          <Controller
            name="artistName"
            control={control}
            render={({ field }) => (
              <TextInput
                value={field.value}
                placeholder="아티스트명을 입력해 주세요"
                onChange={field.onChange}
              />
            )}
          />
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

export default ArtistFilter;

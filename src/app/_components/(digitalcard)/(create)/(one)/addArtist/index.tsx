import { useState } from "react";
import S from "./styles.module.scss";

import Calendar from "@/app/_components/common/calender";
import {
  Button,
  LabelWrap,
  Modal,
  SelectBox,
  TextInput,
} from "@/app/_components/common";
import {
  CreateArtistParamsType,
  GetSearchArtistType,
  createArtist,
} from "@/service/artist";
import { format } from "date-fns";
import { useMutation } from "@tanstack/react-query";
import { NATIONAL_LIST } from "@/constants/form";
import getQueryClient from "@/utils/queryClient";
import APIS from "@/utils/apis";

interface Props {
  onAdd: (newArtist: GetSearchArtistType) => void;
}

type FormItem<T = string> = {
  value: T;
  error: boolean;
};

type ArtistDetailFormType = {
  name: FormItem;
  nameEn: FormItem;
  nameEtc: FormItem;
  birthDate: FormItem<Date | null>;
  deathDate: FormItem<Date | null>;
  nationality: FormItem;
};

const INITIAL_STATE: ArtistDetailFormType = {
  name: { value: "", error: false },
  nameEn: { value: "", error: false },
  nameEtc: { value: "", error: false },
  birthDate: { value: null, error: false },
  deathDate: { value: null, error: false },
  nationality: { value: "", error: false },
};

const AddArtist = ({ onAdd }: Props) => {
  const [visible, setVisible] = useState(false);
  const [artist, setArtist] = useState<ArtistDetailFormType>(INITIAL_STATE);

  const queryClient = getQueryClient();

  const { mutate: artistMutate } = useMutation({
    mutationFn: (data: CreateArtistParamsType) => createArtist(data),
    onSuccess: async (data, variables) => {
      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: [APIS.ARTIST_LIST.queryKey],
        }),
        queryClient.invalidateQueries({
          queryKey: [APIS.ARTIST_SEARCH.queryKey],
        }),
      ]);
      onAdd({
        id: data.id,
        name: data.name,
        nationality: data.nationality,
        birthDate: data.birthDate,
        deathDate: data.deathDate,
      });
    },
  });

  const handleValue = <K extends keyof ArtistDetailFormType>(
    key: K,
    value: ArtistDetailFormType[K]["value"]
  ) => {
    setArtist((prev) => ({
      ...prev,
      [key]: {
        value,
        error: key in REQUIRED_KEYS ? !value : false,
      },
    }));
  };

  const REQUIRED_KEYS: (keyof ArtistDetailFormType)[] = [
    "name",
    "birthDate",
    "nationality",
  ];

  const onClose = () => {
    setVisible(false);
    setArtist(INITIAL_STATE);
  };

  const onSubmit = () => {
    const hasError = REQUIRED_KEYS.some((key) => !artist[key].value);
    if (hasError) {
      setArtist((prev) => {
        const updated = { ...prev };
        REQUIRED_KEYS.forEach((key) => {
          if (!prev[key].value) updated[key].error = true;
        });
        return updated;
      });
      return;
    }

    Modal.confirm({
      title: "작가를 등록하시겠습니까?",
      onConfirm: () => {
        const formatted: CreateArtistParamsType = {
          name: artist.name.value,
          nameEn: artist.nameEn.value || null,
          nameEtc: artist.nameEtc.value || null,
          birthDate: format(artist.birthDate.value!, "yyyy"),
          deathDate: artist.deathDate.value
            ? format(artist.deathDate.value, "yyyy")
            : "활동중",
          nationality: artist.nationality.value,
        };
        artistMutate(formatted);
        onClose();
      },
    });
  };

  if (!visible) {
    return (
      <Button
        type="LINE"
        customClass={S["addBtn"]}
        onClick={() => setVisible(true)}
        text="+ 작가 추가"
      />
    );
  }

  return (
    <div className={S["container"]}>
      <div className={S["wrap"]}>
        <LabelWrap label="작가명" labelW="80px" required>
          <TextInput
            type="text"
            value={artist.name.value}
            error={artist.name.error ? "required" : ""}
            placeholder="작가명을 입력해 주세요."
            onChange={(v) => handleValue("name", v)}
          />
        </LabelWrap>
        <LabelWrap label="" labelW="80px">
          <TextInput
            type="text"
            value={artist.nameEn.value}
            placeholder="작가 영문명을 입력해 주세요.(선택)"
            onChange={(v) => handleValue("nameEn", v)}
          />
        </LabelWrap>
        <LabelWrap label="" labelW="80px">
          <TextInput
            type="text"
            value={artist.nameEtc.value}
            placeholder="작가 한자명을 입력해 주세요.(선택)"
            onChange={(v) => handleValue("nameEtc", v)}
          />
        </LabelWrap>
      </div>
      <div className={S["wrap"]}>
        <LabelWrap label="생몰연도" labelW="80px" required>
          <Calendar
            date={artist.birthDate.value}
            error={artist.birthDate.error}
            setDate={(v) => handleValue("birthDate", v)}
            placeholder="YYYY"
            dateFormat="yyyy"
            showYearPicker
          />
          ~
          <Calendar
            date={artist.deathDate.value}
            setDate={(v) => handleValue("deathDate", v)}
            placeholder="활동중"
            dateFormat="yyyy"
            showYearPicker
          />
        </LabelWrap>
      </div>
      <div className={S["wrap"]}>
        <LabelWrap label="국적" labelW="80px" required>
          <SelectBox
            options={NATIONAL_LIST}
            selected={{
              id: artist.nationality.value,
              name: artist.nationality.value,
            }}
            isError={!!artist.nationality.error}
            onChange={(v) => handleValue("nationality", v.name)}
          />
        </LabelWrap>
      </div>
      <div className={S["handler"]}>
        <Button type="LINE" width="160px" onClick={onClose} text="취소" />
        <Button width="160px" onClick={onSubmit} text="작가추가" />
      </div>
    </div>
  );
};

export default AddArtist;

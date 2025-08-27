import { useEffect, useState } from "react";
import S from "./styles.module.scss";

import Calendar from "@/app/_components/common/calender";
import {
  Button,
  LabelWrap,
  Modal,
  SelectBox,
  TextInput,
  Toast,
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
import CheckBox from "@/app/_components/common/checkBox";
import REGEX from "@/utils/regex";

interface Props {
  onAdd: (newArtist: GetSearchArtistType) => void;
  disabled: boolean;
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

const createInitialState = (): ArtistDetailFormType => ({
  name: { value: "", error: false },
  nameEn: { value: "", error: false },
  nameEtc: { value: "", error: false },
  birthDate: { value: null, error: false },
  deathDate: { value: null, error: false },
  nationality: { value: "", error: false },
});

const CreateArtist = ({ onAdd, disabled }: Props) => {
  const [visible, setVisible] = useState(false);
  const [inAction, setInAction] = useState(true);
  const [artist, setArtist] = useState<ArtistDetailFormType>(
    createInitialState()
  );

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
    "deathDate",
    "nationality",
  ];

  const onClose = () => {
    setVisible(false);
    setInAction(true);
    setArtist(createInitialState());
  };

  const onSubmit = () => {
    const requiredError = REQUIRED_KEYS.some((key) => {
      if (key === "deathDate") {
        return !inAction && !artist.deathDate.value;
      }
      return !artist[key].value;
    });

    const updated = { ...artist };

    setArtist(() => {
      if (requiredError) {
        REQUIRED_KEYS.forEach((key) => {
          if (key === "deathDate") {
            if (!inAction && !updated.deathDate.value) {
              updated.deathDate.error = true;
            }
          } else if (!updated[key].value) {
            updated[key].error = true;
          }
        });
      }

      if (updated.nameEn.value && !REGEX.ONLY_EN.test(updated.nameEn.value)) {
        Toast({
          title: "영문 작가명은 영어,숫자,특수문자만 가능합니다",
        });
        updated["nameEn"].error = true;
      }

      if (
        updated.nameEtc.value &&
        !REGEX.ONLY_CJK.test(updated.nameEtc.value)
      ) {
        Toast({
          title: "한자 작가명은 영어,숫자,특수문자만 가능합니다",
        });
        updated["nameEtc"].error = true;
      }
      return updated;
    });

    const hasError = Object.values(artist).some((item) => item.error);
    if (hasError) return;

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

  useEffect(() => {
    if (visible) {
      setArtist(createInitialState());
    }
  }, [visible]);

  if (!visible || disabled) {
    return (
      <Button
        type="LINE"
        customClass={S["addBtn"]}
        disabled={disabled}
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
            placeholder="작가명을 입력해 주세요"
            onChange={(v) => handleValue("name", v)}
          />
        </LabelWrap>
        <LabelWrap label="" labelW="80px">
          <TextInput
            type="text"
            value={artist.nameEn.value}
            error={artist.nameEn.error ? "required" : ""}
            placeholder="영문 작가명 (선택)"
            onChange={(v) => handleValue("nameEn", v)}
          />
        </LabelWrap>
        <LabelWrap label="" labelW="80px">
          <TextInput
            type="text"
            value={artist.nameEtc.value}
            error={artist.nameEtc.error ? "required" : ""}
            placeholder="한자 작가명 (선택)"
            onChange={(v) => handleValue("nameEtc", v)}
          />
        </LabelWrap>
      </div>
      <div className={S["wrap"]}>
        <LabelWrap label="생몰연도" labelW="80px" required>
          <CheckBox
            label={"활동중"}
            checked={inAction}
            onChange={(e) => {
              const checked = e.target.checked;
              let newDeathDate = {
                value: checked ? null : artist.deathDate.value,
                error: false,
              };

              setArtist((prev) => ({
                ...prev,
                deathDate: newDeathDate,
              }));

              setInAction(checked);
            }}
          />
          <Calendar
            date={artist.birthDate.value}
            error={artist.birthDate.error}
            setDate={(v) => {
              console.log("캘린더 ::", v);
              handleValue("birthDate", v);
            }}
            placeholder="YYYY"
            dateFormat="yyyy"
            showYearPicker
          />
          ~
          <Calendar
            date={artist.deathDate.value}
            error={artist.deathDate.error}
            setDate={(v) => handleValue("deathDate", v)}
            placeholder={inAction ? "활동중" : "YYYY"}
            dateFormat="yyyy"
            disabled={inAction}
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
        <Button width="160px" onClick={onSubmit} text="+ 작가 등록" />
      </div>
    </div>
  );
};

export default CreateArtist;

import { useState } from "react";
import { Button, TextInput } from "../../common";
import S from "./styles.module.scss";
import { CloseIcon, ConfirmIcon } from "@icons/index";

const INIT_VALUE = { year: "", title: "", link: "" };

type ValueType = typeof INIT_VALUE;

interface Props {
  setValue: (v: ValueType) => void;
  placeholder?: {
    year?: string;
    title?: string;
    link?: string;
  };
}
const AddYearTitleLinkList = ({ setValue, placeholder }: Props) => {
  const [isOpen, setIsOpen] = useState(false);
  const [txt, setTxt] = useState(INIT_VALUE);
  const [error, setError] = useState({
    year: false,
    title: false,
    link: false,
  });

  const onClose = () => {
    setIsOpen(false);
    setTxt(INIT_VALUE);
  };
  const handleValue = (key: keyof ValueType, value: string) => {
    if (error[key]) setError((prev) => ({ ...prev, [key]: false }));
    setTxt((prev) => ({ ...prev, [key]: value }));
  };
  const handleSubmit = () => {
    if (!(txt.year && txt.title && txt.link)) {
      const currentError = { ...error };
      if (!txt.year) currentError.year = true;
      if (!txt.title) currentError.title = true;
      if (!txt.link) currentError.link = true;
      setError(currentError);
      return;
    } else {
      setValue(txt);
      onClose();
    }
  };

  return isOpen ? (
    <div className={S["wrap"]}>
      <TextInput
        customClass={S["year"]}
        value={txt.year}
        maxLength={4}
        onlyNumber
        placeholder={placeholder?.year || "YYYY"}
        error={error.year ? "연도를 입력해 주세요" : ""}
        onChange={(v) => handleValue("year", v)}
      />
      <TextInput
        value={txt.title}
        placeholder={placeholder?.title || "출판물을 입력해 주세요"}
        error={
          error.title ? placeholder?.title || "출판물을 입력해 주세요" : ""
        }
        onChange={(v) => handleValue("title", v)}
      />
      <TextInput
        value={txt.link}
        placeholder={placeholder?.link || "링크를 입력해 주세요"}
        error={error.link ? placeholder?.link || "링크를 입력해 주세요" : ""}
        onChange={(v) => handleValue("link", v)}
      />
      <div className={S["handler"]}>
        <button
          className={S["close"]}
          onClick={(e) => {
            e.preventDefault();
            onClose();
          }}
        >
          <CloseIcon width={24} height={24} />
        </button>
        <button
          className={S["confirm"]}
          onClick={(e) => {
            e.preventDefault();
            handleSubmit();
          }}
        >
          <ConfirmIcon width={24} height={24} />
        </button>
      </div>
    </div>
  ) : (
    <Button type="DASHED" text="+" onClick={() => setIsOpen(true)} />
  );
};

export default AddYearTitleLinkList;

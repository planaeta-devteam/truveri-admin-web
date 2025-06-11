import { useState } from "react";
import { Button, TextInput } from "../../common";
import S from "./styles.module.scss";

const INIT_VALUE = { year: "", title: "" };

type ValueType = typeof INIT_VALUE;

interface Props {
  setValue: (v: ValueType) => void;
}
const AddYearTitleList = ({ setValue }: Props) => {
  const [isOpen, setIsOpen] = useState(false);
  const [content, setContent] = useState(INIT_VALUE);
  const [error, setError] = useState({
    year: false,
    title: false,
  });

  const onClose = () => {
    setIsOpen(false);
    setContent(INIT_VALUE);
  };
  const handleVideo = (key: keyof ValueType, value: string) => {
    if (error[key]) setError((prev) => ({ ...prev, [key]: false }));
    setContent((prev) => ({ ...prev, [key]: value }));
  };
  const handleSubmit = () => {
    if (!(content.year && content.title)) {
      const currentError = { ...error };
      if (!content.year) currentError.year = true;
      if (!content.title) currentError.title = true;
      setError(currentError);
      return;
    } else {
      setValue(content);
      onClose();
    }
  };

  return isOpen ? (
    <div className={S["wrap"]}>
      <TextInput
        customClass={S["year"]}
        value={content.year}
        maxLength={4}
        onlyNumber
        placeholder="YYYY"
        error={error.year ? "연도를 입력해주세요" : ""}
        onChange={(v) => handleVideo("year", v)}
      />
      <TextInput
        value={content.title}
        placeholder="제목을 입력해주세요."
        error={error.title ? "제목을 입력해주세요" : ""}
        onChange={(v) => handleVideo("title", v)}
      />

      <div className={S["handler"]}>
        <button
          onClick={(e) => {
            e.preventDefault();
            onClose();
          }}
        >
          ❌
        </button>
        <button
          onClick={(e) => {
            e.preventDefault();
            handleSubmit();
          }}
        >
          ✅
        </button>
      </div>
    </div>
  ) : (
    <Button type="LINE" color="GRAY" text="+" onClick={() => setIsOpen(true)} />
  );
};

export default AddYearTitleList;

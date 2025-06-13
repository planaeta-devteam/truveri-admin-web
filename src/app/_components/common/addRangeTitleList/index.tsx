import { useState } from "react";
import { Button, TextInput } from "../../common";
import S from "./styles.module.scss";
import { CloseIcon, ConfirmIcon } from "@icons/index";

const INIT_VALUE = { startYear: "", endYear: "", title: "" };

type ValueType = typeof INIT_VALUE;

interface Props {
  setValue: (v: ValueType) => void;
}
const AddRangeTitleList = ({ setValue }: Props) => {
  const [isOpen, setIsOpen] = useState(false);
  const [content, setContent] = useState(INIT_VALUE);
  const [error, setError] = useState({
    startYear: false,
    title: false,
  });

  const onClose = () => {
    setIsOpen(false);
    setContent(INIT_VALUE);
  };
  const handleVideo = (key: string, value: string) => {
    setContent((prev) => ({ ...prev, [key]: value }));
  };
  const handleSubmit = () => {
    if (!(content.startYear && content.title)) {
      const currentError = { ...error };
      if (!content.startYear) currentError.startYear = true;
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
        value={content.startYear}
        maxLength={4}
        onlyNumber
        placeholder="YYYY"
        error={error.startYear ? "연도를 입력해 주세요" : ""}
        onChange={(v) => handleVideo("startYear", v)}
      />
      <span className={S["range"]}>~</span>
      <TextInput
        customClass={S["year"]}
        value={content.endYear}
        maxLength={4}
        onlyNumber
        placeholder="YYYY"
        onChange={(v) => handleVideo("endYear", v)}
      />
      <TextInput
        value={content.title}
        placeholder="제목을 입력해 주세요."
        error={error.title ? "제목을 입력해 주세요" : ""}
        onChange={(v) => handleVideo("title", v)}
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
    <Button type="LINE" color="GRAY" text="+" onClick={() => setIsOpen(true)} />
  );
};

export default AddRangeTitleList;

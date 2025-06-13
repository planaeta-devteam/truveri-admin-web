import { useState } from "react";
import { Button, TextInput } from "../../common";
import S from "./styles.module.scss";
import { CloseIcon, ConfirmIcon } from "@icons/index";

const INIT_VALUE = { year: "", title: "", link: "" };

type ValueType = typeof INIT_VALUE;

interface Props {
  setValue: (v: ValueType) => void;
}
const AddYearTitleLinkList = ({ setValue }: Props) => {
  const [isOpen, setIsOpen] = useState(false);
  const [video, setVideo] = useState(INIT_VALUE);
  const [error, setError] = useState({
    year: false,
    title: false,
    link: false,
  });

  const onClose = () => {
    setIsOpen(false);
    setVideo(INIT_VALUE);
  };
  const handleVideo = (key: keyof ValueType, value: string) => {
    if (error[key]) setError((prev) => ({ ...prev, [key]: false }));
    setVideo((prev) => ({ ...prev, [key]: value }));
  };
  const handleSubmit = () => {
    if (!(video.year && video.title && video.link)) {
      const currentError = { ...error };
      if (!video.year) currentError.year = true;
      if (!video.title) currentError.title = true;
      if (!video.link) currentError.link = true;
      setError(currentError);
      return;
    } else {
      setValue(video);
      onClose();
    }
  };

  return isOpen ? (
    <div className={S["wrap"]}>
      <TextInput
        customClass={S["year"]}
        value={video.year}
        maxLength={4}
        onlyNumber
        placeholder="YYYY"
        error={error.year ? "연도를 입력해 주세요" : ""}
        onChange={(v) => handleVideo("year", v)}
      />
      <TextInput
        value={video.title}
        placeholder="제목을 입력해 주세요."
        error={error.title ? "제목을 입력해 주세요" : ""}
        onChange={(v) => handleVideo("title", v)}
      />
      <TextInput
        value={video.link}
        placeholder="링크를 입력해 주세요."
        error={error.link ? "링크를 입력해 주세요" : ""}
        onChange={(v) => handleVideo("link", v)}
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

export default AddYearTitleLinkList;

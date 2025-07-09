import { useState } from "react";
import { Button, TextInput } from "../../common";
import S from "./styles.module.scss";
import { CloseIcon, ConfirmIcon } from "@icons/index";

interface Props {
  placeholder?: string;
  setValue: (v: string) => void;
}
const AddStringList = ({ placeholder, setValue }: Props) => {
  const [isOpen, setIsOpen] = useState(false);
  const [str, setStr] = useState("");
  const [error, setError] = useState(false);

  const onClose = () => {
    setIsOpen(false);
    setStr("");
    setError(false);
  };
  const handleContent = (v: string) => {
    if (error) {
      setError(false);
    }
    setStr(v);
  };
  const handleSubmit = () => {
    if (!str) {
      setError(true);
      return;
    } else {
      setValue(str);
      onClose();
    }
  };
  return isOpen ? (
    <div className={S["wrap"]}>
      <TextInput
        value={str}
        onChange={handleContent}
        placeholder={placeholder}
        error={error ? "입력해주세요" : undefined}
      />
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
  ) : (
    <Button
      type="DASHED"
      text="+ 작품영상 추가"
      onClick={() => setIsOpen(true)}
    />
  );
};

export default AddStringList;

import { useState } from "react";
import { Button, TextInput } from "../../common";
import S from "./styles.module.scss";
import { CloseIcon, ConfirmIcon } from "@icons/index";

const InitValue = ["", ""];
const InitError = [false, false];
interface Props {
  setValue: (v: string[]) => void;
}
const AddDoubleStringList = ({ setValue }: Props) => {
  const [isOpen, setIsOpen] = useState(false);
  const [strs, setStrs] = useState(InitValue);
  const [error, setError] = useState(InitError);

  const onClose = () => {
    setIsOpen(false);
    setStrs(InitValue);
    setError(InitError);
  };
  const handleContent = (order: 1 | 2, v: string) => {
    if (error[order - 1]) {
      setError([!strs[0], !strs[1]]);
    }
    setStrs((prev) => (order === 1 ? [v, prev[1]] : [prev[0], v]));
  };
  const handleSubmit = () => {
    if (!strs[0] || !strs[1]) {
      setError([!strs[0], !strs[1]]);
      return;
    } else {
      setValue(strs);
      setError(InitError);
      onClose();
    }
  };
  return isOpen ? (
    <div className={S["wrap"]}>
      <TextInput
        value={strs[0]}
        onChange={(v) => handleContent(1, v)}
        error={error[0] ? "제목을 입력해주세요" : undefined}
        placeholder="영상 제목을 입력해주세요."
      />
      <TextInput
        value={strs[1]}
        onChange={(v) => handleContent(2, v)}
        error={error[1] ? "URL을 입력해주세요" : undefined}
        placeholder="영상 URL을 입력해주세요."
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
    <Button type="LINE" color="GRAY" text="+" onClick={() => setIsOpen(true)} />
  );
};

export default AddDoubleStringList;

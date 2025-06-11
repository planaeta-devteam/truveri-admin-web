import { useState } from "react";
import { Button, TextInput } from "../../common";
import S from "./styles.module.scss";

interface Props {
  setValue: (v: string) => void;
}
const AddStringList = ({ setValue }: Props) => {
  const [isOpen, setIsOpen] = useState(false);
  const [str, setStr] = useState("");

  const onClose = () => {
    setIsOpen(false);
    setStr("");
  };
  return isOpen ? (
    <div className={S["wrap"]}>
      <TextInput value={str} onChange={setStr} />
      <button
        onClick={(e) => {
          e.preventDefault();
          onClose();
        }}
      >
        취소
      </button>
      <button
        onClick={(e) => {
          e.preventDefault();
          setValue(str);
          onClose();
        }}
      >
        등록
      </button>
    </div>
  ) : (
    <Button type="LINE" color="GRAY" text="+" onClick={() => setIsOpen(true)} />
  );
};

export default AddStringList;

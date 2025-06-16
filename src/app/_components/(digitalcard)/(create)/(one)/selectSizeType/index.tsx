import { DigitalCardFormType } from "@/types/form";
import { useFormContext } from "react-hook-form";
import S from "./styles.module.scss";

interface Props {
  type: DigitalCardFormType["sizeType"];
  selectType: (selected: DigitalCardFormType["sizeType"]) => void;
}
const SelectSizeType = ({ type, selectType }: Props) => {
  const { clearErrors } = useFormContext();

  const SIZE_CHIPS: { id: DigitalCardFormType["sizeType"]; name: string }[] = [
    {
      id: "WH",
      name: "가로x세로",
    },
    {
      id: "WHD",
      name: "높이",
    },
    {
      id: "ETC",
      name: "직접입력",
    },
  ];

  return (
    <div className={S["handler"]}>
      {SIZE_CHIPS.map(({ id, name }) => (
        <button
          key={id}
          type="button"
          className={id === type ? S["active"] : ""}
          onClick={() => {
            clearErrors("size");
            selectType(id);
          }}
        >
          {name}
        </button>
      ))}
    </div>
  );
};

export default SelectSizeType;

import S from "./styles.module.scss";
import { TextInput } from "@/app/_components/common";
import { ArtSizeType, DigitalCardFormType } from "@/types/form";
import { useFormContext } from "react-hook-form";

interface Props {
  size: ArtSizeType;
  error?: boolean;
  setSize: (key: string, value: string) => void;
}
const SelectSize = ({ size, error, setSize }: Props) => {
  const { getValues } = useFormContext();
  const type = getValues().sizeType;

  return (
    <div className={S["container"]}>
      <div className={S["input"]}>
        {type === "WH" && (
          <>
            <div className={S["input-wrap"]}>
              <TextInput
                className={S["input-item"]}
                value={size.sizeWidth}
                onlyNumber
                error={error && !size.sizeWidth ? "사이즈는 필수입니다." : ""}
                onChange={(v) => setSize("sizeWidth", v)}
                placeholder="가로"
              />
              cm
            </div>
            <div>x</div>
            <div className={S["input-wrap"]}>
              <TextInput
                className={S["input-item"]}
                value={size.sizeHeight}
                onlyNumber
                error={error && !size.sizeHeight ? "사이즈는 필수입니다." : ""}
                onChange={(v) => setSize("sizeHeight", v)}
                placeholder="세로"
              />
              cm
            </div>
          </>
        )}
        {type === "WHD" && (
          <>
            <div className={S["input-wrap"]}>
              <TextInput
                className={S["input-item"]}
                value={size.sizeWidth}
                onlyNumber
                error={error && !size.sizeWidth ? "사이즈는 필수입니다." : ""}
                onChange={(v) => setSize("sizeWidth", v)}
                placeholder="가로"
              />
              cm
            </div>
            <div>x</div>
            <div className={S["input-wrap"]}>
              <TextInput
                className={S["input-item"]}
                value={size.sizeHeight}
                onlyNumber
                error={error && !size.sizeHeight ? "사이즈는 필수입니다." : ""}
                onChange={(v) => setSize("sizeHeight", v)}
                placeholder="세로"
              />
              cm
            </div>
            <div>x</div>
            <div className={S["input-wrap"]}>
              <TextInput
                className={S["input-item"]}
                value={size.sizeDepth}
                onlyNumber
                error={error && !size.sizeDepth ? "사이즈는 필수입니다." : ""}
                onChange={(v) => setSize("sizeDepth", v)}
                placeholder="높이"
              />
              cm
            </div>
          </>
        )}
        {type === "ETC" && (
          <TextInput
            className={S["input-item"]}
            value={size.sizeEtc}
            error={error && !size.sizeEtc ? "사이즈는 필수입니다." : ""}
            onChange={(v) => setSize("sizeEtc", v)}
            placeholder="직접입력"
          />
        )}
      </div>
    </div>
  );
};

export default SelectSize;

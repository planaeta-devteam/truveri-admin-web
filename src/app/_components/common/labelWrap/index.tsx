import { PropsWithChildren } from "react";
import S from "./styles.module.scss";

interface Props extends PropsWithChildren {
  label?: string;
  labelHint?: string;
  full?: boolean;
  dir?: "row" | "column";
  labelW?: string;
  required?: boolean;
}
const LabelWrap = ({
  label = "",
  labelHint,
  full,
  dir = "row",
  labelW,
  required,
  children,
}: Props) => {
  return (
    <div
      className={`${S["wrapper"]} ${S[dir]}`}
      style={{ width: full ? "100%" : undefined }}
    >
      <div className={S["label"]} style={{ minWidth: labelW || undefined }}>
        {label}
        {required && <span className={S["required"]}>*</span>}
        {labelHint && <span className={S["hint"]}>{labelHint}</span>}
      </div>
      {children}
    </div>
  );
};

export default LabelWrap;

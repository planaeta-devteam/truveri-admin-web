import { PropsWithChildren } from "react";
import S from "./styles.module.scss";

interface Props extends PropsWithChildren {
  label?: string;
  full?: boolean;
  dir?: "row" | "column";
  labelW?: string;
  required?: boolean;
}
const LabelWrap = ({
  label = "",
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
      </div>
      {children}
    </div>
  );
};

export default LabelWrap;

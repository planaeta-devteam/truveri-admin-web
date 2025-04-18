import { PropsWithChildren } from "react";
import S from "./styles.module.scss";

interface Props extends PropsWithChildren {
  label?: string;
  full?: boolean;
  dir?: "row" | "column";
  labelW?: string;
}
const LabelWrap = ({
  label = "",
  full,
  dir = "row",
  labelW,
  children,
}: Props) => {
  return (
    <div
      className={`${S["wrapper"]} ${S[dir]}`}
      style={{ width: full ? "100%" : undefined }}
    >
      <div className={S["label"]} style={{ minWidth: labelW || undefined }}>
        {label}
      </div>
      {children}
    </div>
  );
};

export default LabelWrap;

import { PropsWithChildren } from "react";
import S from "./styles.module.scss";

interface Props extends PropsWithChildren {
  label: string;
  full?: boolean;
  dir?: "row" | "column";
}
const LabelWrap = ({ label, dir = "row", full, children }: Props) => {
  return (
    <div
      className={`${S["wrapper"]} ${S[dir]}`}
      style={{ width: full ? "100%" : undefined }}
    >
      <div className={S["label"]}>{label}</div>
      {children}
    </div>
  );
};

export default LabelWrap;

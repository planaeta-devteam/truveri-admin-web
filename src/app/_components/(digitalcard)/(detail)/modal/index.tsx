import { PropsWithChildren } from "react";
import S from "./styles.module.scss";
import useShareSelectStore from "@/store/useShareSelectStore";

const ModalWrap = ({ children }: PropsWithChildren) => {
  const modalClose = useShareSelectStore().modalClose;
  return (
    <div className={S["preview"]}>
      <div className={S["preview-container"]}>{children}</div>
      <div className={S["dimm"]} onClick={() => modalClose()} />
    </div>
  );
};

export default ModalWrap;

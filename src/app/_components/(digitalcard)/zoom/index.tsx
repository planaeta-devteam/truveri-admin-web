import Image from "next/image";
import S from "./styles.module.scss";

interface Props {
  openZoom: boolean;
  zoomOut: () => void;
  img: string;
  objectFit?: "cover" | "contain";
}
const ImageZoom = ({
  openZoom,
  zoomOut,
  img,
  objectFit = "contain",
}: Props) => {
  return (
    openZoom &&
    img && (
      <>
        <div className={S["zoom"]} onClick={zoomOut}>
          <div className={S["zoom-modal"]}>
            <Image src={img} alt="작품 대표이미지" fill style={{ objectFit }} />
          </div>
        </div>
        <div className={S["zoom-dimm"]} onClick={zoomOut} />
      </>
    )
  );
};

export default ImageZoom;

import Image from "next/image";
import { useState } from "react";
import ImageZoom from "../../zoom";
import S from "./styles.module.scss";
interface Props {
  img: string;
}
const ZoomThumbnail = ({ img }: Props) => {
  const [openZoom, setOpenZoom] = useState(false);

  return (
    <>
      {img && (
        <ImageZoom
          openZoom={openZoom}
          zoomOut={() => setOpenZoom(false)}
          img={img}
        />
      )}
      <li className={S["thumbnail"]}>
        <div
          className={S["zoom-target"]}
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            setOpenZoom(true);
          }}
        />
        <Image
          src={img as string}
          alt="thumbnail"
          fill
          sizes="402px"
          priority
          fetchPriority="high"
        />
      </li>
    </>
  );
};

export default ZoomThumbnail;

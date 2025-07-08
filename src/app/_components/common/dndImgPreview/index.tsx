"use client";

import Image from "next/image";
import S from "./styles.module.scss";
import { CloseIcon } from "@icons/index";
import Dnd from "../dnd";
import { PropsWithChildren, useState } from "react";
import ImageZoom from "../../(digitalcard)/zoom";

interface Props extends PropsWithChildren {
  originImg?: string;
  img?: string;
  objectFit?: "cover" | "contain";
  setFile: (file: File) => void;
  onDelete: () => void;
  readonly?: boolean;
  error?: boolean;
  zoom?: boolean;
}
const DndImgPreview = ({
  originImg,
  img,
  objectFit = "contain",
  setFile,
  onDelete,
  readonly,
  children,
  error,
  zoom,
}: Props) => {
  const [openZoom, setOpenZoom] = useState(false);

  const handleFiles = (files: File[]) => {
    const file = Array.from(files)[0];
    setFile(file);
  };

  return (
    <>
      {zoom && img && (
        <ImageZoom
          openZoom={openZoom}
          zoomOut={() => setOpenZoom(false)}
          img={img}
        />
      )}

      <Dnd
        customClass={`${S["wrap"]} ${readonly ? S["readonly"] : ""} ${
          error ? S["error"] : ""
        }`}
        accept="image/*"
        highlightClass={readonly ? "" : S["highlight"]}
        handleFiles={handleFiles}
        readonly={readonly}
      >
        {img ? (
          <>
            {!readonly && (
              <button
                className={S["delete"]}
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  onDelete();
                }}
              >
                <CloseIcon />
              </button>
            )}
            {readonly && zoom && (
              <div
                className={S["zoom-target"]}
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  setOpenZoom(true);
                }}
              />
            )}
            <Image
              src={originImg || img}
              alt="작품 대표이미지"
              fill
              style={{ objectFit }}
            />
          </>
        ) : (
          children
        )}
      </Dnd>
    </>
  );
};

export default DndImgPreview;

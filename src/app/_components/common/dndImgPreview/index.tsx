"use client";

import S from "./styles.module.scss";
import { CloseIcon, LoadingSpinner } from "@icons/index";
import Dnd from "../dnd";
import { PropsWithChildren, useState } from "react";
import ImageZoom from "../../(digitalcard)/zoom";

interface Props extends PropsWithChildren {
  zoomImg?: string;
  img?: string;
  objectFit?: "cover" | "contain";
  setFile?: (file: File) => void;
  onDelete?: () => void;
  readonly?: boolean;
  isLoading?: boolean;
  error?: boolean;
  width?: string;
  height?: string;
}
const DndImgPreview = ({
  zoomImg,
  img,
  objectFit = "contain",
  setFile,
  onDelete,
  readonly,
  children,
  isLoading,
  error,
  width,
  height,
}: Props) => {
  const [openZoom, setOpenZoom] = useState(false);

  const handleFiles = (files: File[]) => {
    const file = Array.from(files)[0];
    setFile && setFile(file);
  };

  const isZoom = !!zoomImg;

  return (
    <>
      {isZoom && (
        <ImageZoom
          openZoom={openZoom}
          zoomOut={() => setOpenZoom(false)}
          img={zoomImg}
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
        {isLoading ? (
          <LoadingSpinner />
        ) : img ? (
          <>
            {!readonly && onDelete && (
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
            {readonly && isZoom && (
              <div
                className={S["zoom-target"]}
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  setOpenZoom(true);
                }}
              />
            )}
            <img src={img} alt="작품 대표이미지" style={{ objectFit }} />
          </>
        ) : (
          children
        )}
      </Dnd>
    </>
  );
};

export default DndImgPreview;

"use client";

import Image from "next/image";
import S from "./styles.module.scss";
import { CloseIcon } from "@icons/index";
import Dnd from "../dnd";
import { PropsWithChildren } from "react";

interface Props extends PropsWithChildren {
  img?: string;
  objectFit?: "cover" | "contain";
  setFile: (file: File) => void;
  onDelete: () => void;
  readonly?: boolean;
  error?: boolean;
}
const DndImgPreview = ({
  img,
  objectFit = "contain",
  setFile,
  onDelete,
  readonly,
  children,
  error,
}: Props) => {
  const handleFiles = (files: File[]) => {
    const file = Array.from(files)[0];
    setFile(file);
  };

  return (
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
          <Image src={img} alt="작품 대표이미지" fill style={{ objectFit }} />
        </>
      ) : (
        children
      )}
    </Dnd>
  );
};

export default DndImgPreview;

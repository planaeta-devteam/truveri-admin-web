"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import S from "./styles.module.scss";
import { CloseIcon, EmptyPhotoIcon } from "@icons/index";

interface Props {
  customClass?: string;
  img?: string;
  objectFit?: "cover" | "contain";
  setImage: (file: File) => void;
  onDelete: () => void;
  readonly?: boolean;
}
const DndImage = ({
  customClass,
  img,
  objectFit = "contain",
  setImage,
  onDelete,
  readonly,
}: Props) => {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [highlight, setHighlight] = useState(false);

  const handleFiles = (files: FileList) => {
    const file = Array.from(files)[0];
    setImage(file);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setHighlight(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      handleFiles(e.dataTransfer.files);
      e.dataTransfer.clearData();
    }
  };

  return (
    <div
      className={`${S["wrap"]} ${customClass || ""} ${
        readonly ? S["readonly"] : ""
      } ${highlight ? S["highlight"] : ""}`}
      onDragOver={(e) => {
        e.preventDefault();
        setHighlight(true);
      }}
      onDragLeave={() => setHighlight(false)}
      onDrop={readonly ? undefined : handleDrop}
      onClick={readonly ? undefined : () => inputRef.current?.click()}
    >
      {readonly ? (
        <div className={S["empty"]}>
          <EmptyPhotoIcon width={120} height={120} />
          <p>등록된 이미지가 없습니다.</p>
        </div>
      ) : img ? (
        <>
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
          <Image src={img} alt="작품 대표이미지" fill style={{ objectFit }} />
        </>
      ) : (
        <p>여기에 파일을 드래그하거나 클릭해서 업로드</p>
      )}
      <input
        type="file"
        ref={inputRef}
        hidden
        multiple
        onChange={(e) => {
          if (e.target.files) {
            handleFiles(e.target.files);
          }
          e.target.value = "";
        }}
      />
    </div>
  );
};

export default DndImage;

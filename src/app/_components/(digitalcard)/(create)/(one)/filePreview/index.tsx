import React, { PropsWithChildren, useMemo } from "react";
import S from "./styles.module.scss";
import { isAcceptedImage, isAcceptedVideo } from "@/utils/handler";
import { CloseIcon } from "@icons/index";
import { IMAGE_EXTENSION_REGEX, VIDEO_EXTENSION_REGEX } from "@/constants/form";

interface PreviewProps extends PropsWithChildren {
  handleDelete?: () => void;
}
const PreviewWrap = ({ handleDelete, children }: PreviewProps) => {
  return (
    <div className={S["preview"]}>
      {handleDelete && (
        <button className={S["delete"]} onClick={handleDelete}>
          <CloseIcon width={24} heigh={24} />
        </button>
      )}
      {children}
    </div>
  );
};

interface Props {
  file: File | string | null;
  fileName: string;
  readOnly?: boolean;
  handleDelete?: () => void;
}
const FilePreview = ({ file, fileName, readOnly, handleDelete }: Props) => {
  const isFile = file instanceof File;

  const fileURL = useMemo(() => {
    if (file) {
      return isFile ? URL.createObjectURL(file) : file;
    } else {
      return null;
    }
  }, [file]);

  if (!file || !fileURL) return null;

  if (IMAGE_EXTENSION_REGEX.test(fileName) || isAcceptedImage(file)) {
    return (
      <PreviewWrap handleDelete={readOnly ? undefined : handleDelete}>
        <img src={fileURL} alt="이미지 미리보기" />
      </PreviewWrap>
    );
  }

  if (VIDEO_EXTENSION_REGEX.test(fileName) || isAcceptedVideo(file)) {
    return (
      <PreviewWrap handleDelete={readOnly ? undefined : handleDelete}>
        <video src={fileURL} controls />
      </PreviewWrap>
    );
  }

  return <p>지원하지 않는 파일 형식입니다.</p>;
};

export default FilePreview;

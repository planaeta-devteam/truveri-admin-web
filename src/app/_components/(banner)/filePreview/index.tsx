import React, { PropsWithChildren, useMemo } from "react";
import { useFormContext, useWatch } from "react-hook-form";
import S from "./styles.module.scss";
import { isAcceptedImage, isAcceptedVideo } from "@/utils/handler";
import { CloseIcon } from "@icons/index";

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
  readOnly: boolean;
}
const FilePreview = ({ readOnly }: Props) => {
  const { control, setValue } = useFormContext();
  const file: File | string | null = useWatch({ control, name: "file" });
  const isFile = file instanceof File;

  const fileURL = useMemo(() => {
    if (file) {
      return isFile ? URL.createObjectURL(file) : file;
    } else {
      return null;
    }
  }, [file]);

  if (!file || !fileURL) return null;

  const handleDelete = () => {
    setValue("file", null);
  };

  if (isAcceptedImage(file)) {
    return (
      <PreviewWrap handleDelete={readOnly ? undefined : handleDelete}>
        <img src={fileURL} alt="이미지 미리보기" />
      </PreviewWrap>
    );
  }

  if (isAcceptedVideo(file)) {
    return (
      <PreviewWrap handleDelete={readOnly ? undefined : handleDelete}>
        <video src={fileURL} controls />
      </PreviewWrap>
    );
  }

  return <p>지원하지 않는 파일 형식입니다.</p>;
};

export default FilePreview;

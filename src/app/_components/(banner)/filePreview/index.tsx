import React, { PropsWithChildren, useMemo } from "react";
import { useFormContext, useWatch } from "react-hook-form";
import S from "./styles.module.scss";
import { isAcceptedImage, isAcceptedVideo } from "@/utils/handler";

interface PreviewProps extends PropsWithChildren {
  handleDelete?: () => void;
}
const PreviewWrap = ({ handleDelete, children }: PreviewProps) => {
  return (
    <div className={S["preview"]}>
      {handleDelete && (
        <div className={S["delete"]} onClick={handleDelete}>
          X
        </div>
      )}
      {children}
    </div>
  );
};

const commonStyle = {
  width: "100%",
  height: "auto",
  maxHeight: "360px",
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
        <img src={fileURL} alt="이미지 미리보기" style={commonStyle} />
      </PreviewWrap>
    );
  }

  if (isAcceptedVideo(file)) {
    return (
      <PreviewWrap handleDelete={readOnly ? undefined : handleDelete}>
        <video src={fileURL} controls style={commonStyle} />
      </PreviewWrap>
    );
  }

  return <p>지원하지 않는 파일 형식입니다.</p>;
};

export default FilePreview;

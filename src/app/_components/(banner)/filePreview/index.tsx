import React, { PropsWithChildren, useMemo } from "react";
import { useFormContext, useWatch } from "react-hook-form";
import S from "./styles.module.scss";

interface PreviewProps extends PropsWithChildren {
  handleDelete: () => void;
}
const PreviewWrap = ({ handleDelete, children }: PreviewProps) => {
  return (
    <div className={S["preview"]}>
      <div className={S["delete"]} onClick={handleDelete}>
        X
      </div>
      {children}
    </div>
  );
};

const commonStyle = { width: "100%", maxWidth: "380px", height: "auto" };

export const FilePreview = () => {
  const { control, setValue } = useFormContext();
  const file = useWatch({ control, name: "file" });

  const fileURL = useMemo(() => {
    return file ? URL.createObjectURL(file) : null;
  }, [file]);

  if (!file || !fileURL) return null;

  const handleDelete = () => {
    setValue("file", null);
  };

  if (file.type.startsWith("image/")) {
    return (
      <PreviewWrap handleDelete={handleDelete}>
        <img src={fileURL} alt="이미지 미리보기" style={commonStyle} />
      </PreviewWrap>
    );
  }

  if (file.type.startsWith("video/")) {
    return (
      <PreviewWrap handleDelete={handleDelete}>
        <video src={fileURL} controls style={commonStyle} />
      </PreviewWrap>
    );
  }

  return <p>지원하지 않는 파일 형식입니다.</p>;
};

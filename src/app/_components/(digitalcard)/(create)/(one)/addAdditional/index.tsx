import { Button, Toast } from "@/app/_components/common";
import Dnd from "@/app/_components/common/dnd";
import { getNameUrlForUploadFile } from "@/service/photocard";
import { DigitalCardFormType, UploadedFileType } from "@/types/form";
import FilePreview from "../filePreview";
import {
  checkFileSize,
  overUploadMaxLength,
  splitFilename,
} from "@/utils/handler";
import { useController, useFormContext } from "react-hook-form";
import S from "./styles.module.scss";
import { useState } from "react";
import { LoadingSpinner } from "@icons/index";

const AddAditional = () => {
  const [isLoading, setIsLoading] = useState(0);
  const { control, setValue } = useFormContext<DigitalCardFormType>();
  const {
    field: { value: uploading },
  } = useController({
    name: "uploading",
    control,
  });
  const {
    field: { value: fileList },
  } = useController({
    name: "additionalMediaList",
    control,
  });

  const handleAddingFile = (
    fileList: DigitalCardFormType["additionalMediaList"]
  ) => {
    setValue("additionalMediaList", fileList);
  };

  const loadingArr = new Array(isLoading).fill(null);
  return (
    <div className={S["additional"]}>
      {(!!fileList.length || !!isLoading) && (
        <ul className={S["addedList"]}>
          {!!fileList.length &&
            fileList.map((file, index) => {
              const { name, extension } = splitFilename(file.name);
              const handleDelete = () => {
                handleAddingFile(fileList.filter((_, i) => i !== index));
              };

              return (
                <li key={`${index}_${file.name}`} className={S["addedItem"]}>
                  <FilePreview
                    file={file.url}
                    fileName={file.name}
                    handleDelete={handleDelete}
                  />
                  <p className={S["nameWrap"]}>
                    <span className={S["name"]}>{name}</span>
                    <span className={S["type"]}>.{extension}</span>
                  </p>
                </li>
              );
            })}
          {!!isLoading &&
            loadingArr.map((_, index) => {
              return (
                <li key={`loading_${index}`} className={S["loading"]}>
                  <LoadingSpinner />
                </li>
              );
            })}
        </ul>
      )}
      {!fileList.length && (
        <p className={S["placeholder"]}>
          대표이미지 외의 추가이미지 업로드가 가능합니다 (최대 10개)
        </p>
      )}
      <Dnd
        accept="image/*"
        // accept="image/*,video/*"
        multiple
        handleFiles={async (files) => {
          if (!files.length) return;

          const isOver = overUploadMaxLength(
            10,
            fileList.length + files.length
          );
          if (isOver) return;

          setValue("uploading", { ...uploading, additional: true });
          setIsLoading(files.length);
          const fileArray = files.filter((file): file is File => {
            const passedSize = checkFileSize(file.size, 100);
            return passedSize || file instanceof File;
          });

          const results = await Promise.allSettled(
            fileArray.map((file) => getNameUrlForUploadFile(file))
          );

          const successfulUploads = results
            .filter(
              (r): r is PromiseFulfilledResult<UploadedFileType> =>
                r.status === "fulfilled"
            )
            .map((r) => r.value);

          if (successfulUploads.length > 0) {
            handleAddingFile([...fileList, ...successfulUploads]);
          }

          setValue("uploading", { ...uploading, additional: false });
          setIsLoading(0);

          // 실패한 파일 로깅 또는 알림 (선택)
          const failedCount = results.filter(
            (r) => r.status === "rejected"
          ).length;
          if (failedCount > 0) {
            Toast({
              title: `${failedCount}개의 파일 업로드에 실패했습니다`,
            });
          }
        }}
      >
        <Button type="DASHED" text="+ 작품이미지 추가" onClick={() => {}} />
      </Dnd>
    </div>
  );
};

export default AddAditional;

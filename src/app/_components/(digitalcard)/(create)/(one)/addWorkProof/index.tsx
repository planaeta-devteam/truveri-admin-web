import { Button, Toast } from "@/app/_components/common";
import { getNameUrlForUploadFile } from "@/service/photocard";
import { DigitalCardFormType, UploadedFileType } from "@/types/form";
import { checkFileSize, overUploadMaxLength } from "@/utils/handler";
import { useState } from "react";
import { useController, useFormContext } from "react-hook-form";
import S from "./styles.module.scss";
import { CloseIcon, FileIcon, UploadIcon } from "@icons/index";
import Dnd from "@/app/_components/common/dnd";

interface Props {
  readonly: boolean;
}
const AddWorkProof = ({ readonly }: Props) => {
  const [isLoading, setIsLoading] = useState(0);
  const { setValue, control } = useFormContext<DigitalCardFormType>();
  const {
    field: { value: uploading },
  } = useController({
    name: "uploading",
    control,
  });
  const { field } = useController({
    name: "workProofFileList",
    control,
  });

  const fileList = field.value;
  const loadingArr = new Array(isLoading).fill(null);

  const handleAddingFile = (
    fileList: DigitalCardFormType["workProofFileList"]
  ) => {
    setValue("workProofFileList", fileList);
  };

  return (
    <div className={S["container"]}>
      {(!!fileList.length || !!isLoading) && (
        <ul className={S["addedList"]}>
          {!!fileList.length &&
            fileList.map((file, index) => {
              const handleDelete = () => {
                handleAddingFile(fileList.filter((_, i) => i !== index));
              };

              return (
                <li key={`${index}_${file.name}`} className={S["addedItem"]}>
                  <div className={S["preview"]}>
                    <p>
                      <FileIcon />
                      {file.name}
                    </p>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        handleDelete();
                      }}
                    >
                      <CloseIcon width={18} height={18} />
                    </button>
                  </div>
                </li>
              );
            })}
          {!!isLoading &&
            loadingArr.map((_, index) => {
              return (
                <li
                  key={`loading_${index}`}
                  className={`${S["addedItem"]} ${S["loading"]}`}
                >
                  Uploading...
                </li>
              );
            })}
        </ul>
      )}
      {!fileList.length && (
        <p className={S["placeholder"]}>
          작품포증서, 작가확인서 업로드가 가능합니다 (최대 3개)
        </p>
      )}
      <Dnd
        accept="image/*"
        // accept="image/*,video/*"
        multiple
        handleFiles={async (files) => {
          if (!files.length) return;

          const isOver = overUploadMaxLength(3, fileList.length + files.length);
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
        {/* <div className={S["empty"]}>
          <UploadIcon width={24} height={24} />
          <span>
            {"작품보증서, 작가확인서 업로드가 가능합니다. (최대 3개)"}
          </span>
        </div> */}
        <Button
          type="DASHED"
          text="+ 작품보증서, 작가확인서 추가"
          onClick={() => {}}
        />
      </Dnd>
    </div>
  );
};

export default AddWorkProof;

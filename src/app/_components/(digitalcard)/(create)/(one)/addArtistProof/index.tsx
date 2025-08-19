import { FileInput, Toast } from "@/app/_components/common";
import { getNameUrlForUploadFile } from "@/service/photocard";
import { DigitalCardFormType, UploadedFileType } from "@/types/form";
import { checkFileSize } from "@/utils/handler";
import { useState } from "react";
import { useController, useFormContext } from "react-hook-form";
import S from "./styles.module.scss";
import { CloseIcon, FileIcon, LoadingSpinner, UploadIcon } from "@icons/index";
import Dnd from "@/app/_components/common/dnd";

interface Props {
  readonly: boolean;
}
const addArtistProof = ({ readonly }: Props) => {
  // const [isLoading, setIsLoading] = useState(0);
  const { setValue, control, watch } = useFormContext<DigitalCardFormType>();
  const uploading = watch("uploading");

  const { field } = useController({
    name: "artistCertificateImageList",
    control,
  });

  const file = field.value[0];
  const isLoading = uploading.artistCertificateFile;

  return (
    <FileInput
      {...field}
      id={field.name}
      value={
        uploading?.artistCertificateFile ? "업로드중..." : file?.name || ""
      }
      accept="image/*"
      placeholder="보험증서 업로드가 가능합니다"
      readOnly={readonly || isLoading}
      onDelete={() => field.onChange([])}
      onChange={async (imgFile) => {
        if (!(imgFile instanceof File)) return;
        setValue("uploading", {
          ...uploading,
          artistCertificateFile: true,
        });
        const fileData = await getNameUrlForUploadFile(imgFile);
        setValue("uploading", {
          ...uploading,
          artistCertificateFile: false,
        });
        field.onChange([fileData]);
      }}
    />
  );

  // return (
  //   <div className={S["container"]}>
  //     {(!!fileList.length || !!isLoading) && (
  //       <ul className={S["addedList"]}>
  //         {!!fileList.length &&
  //           fileList.map((file, index) => {
  //             const handleDelete = () => {
  //               handleAddingFile(fileList.filter((_, i) => i !== index));
  //             };

  //             return (
  //               <li key={`${index}_${file.name}`} className={S["addedItem"]}>
  //                 <div className={S["preview"]}>
  //                   <p>
  //                     <FileIcon />
  //                     {file.name}
  //                   </p>
  //                   <button
  //                     type="button"
  //                     onClick={(e) => {
  //                       e.preventDefault();
  //                       e.stopPropagation();
  //                       handleDelete();
  //                     }}
  //                   >
  //                     <CloseIcon width={18} height={18} />
  //                   </button>
  //                 </div>
  //               </li>
  //             );
  //           })}
  //         {!!isLoading &&
  //           loadingArr.map((_, index) => {
  //             return (
  //               <li
  //                 key={`loading_${index}`}
  //                 className={`${S["addedItem"]} ${S["loading"]}`}
  //               >
  //                 Uploading...
  //               </li>
  //             );
  //           })}
  //       </ul>
  //     )}
  //     <Dnd
  //       accept="image/*"
  //       // accept="image/*,video/*"
  //       multiple
  //       handleFiles={async (files) => {
  //         if (!files.length) return;

  //         if (3 < fileList.length + files.length) {
  //           Toast({ title: "최대 3개까지 업로드 가능합니다" });
  //           return;
  //         }

  //         setValue("uploading", { ...uploading, artistCertificateFile: true });
  //         setIsLoading(files.length);
  //         const fileArray = files.filter((file): file is File => {
  //           const passedSize = checkFileSize(file.size, 100);
  //           return passedSize || file instanceof File;
  //         });

  //         const results = await Promise.allSettled(
  //           fileArray.map((file) => getNameUrlForUploadFile(file))
  //         );

  //         const successfulUploads = results
  //           .filter(
  //             (r): r is PromiseFulfilledResult<UploadedFileType> =>
  //               r.status === "fulfilled"
  //           )
  //           .map((r) => r.value);

  //         if (successfulUploads.length > 0) {
  //           handleAddingFile([...fileList, ...successfulUploads]);
  //         }

  //         setValue("uploading", { ...uploading, artistCertificateFile: false });
  //         setIsLoading(0);

  //         // 실패한 파일 로깅 또는 알림 (선택)
  //         const failedCount = results.filter(
  //           (r) => r.status === "rejected"
  //         ).length;
  //         if (failedCount > 0) {
  //           Toast({
  //             title: `${failedCount}개의 파일 업로드에 실패했습니다`,
  //           });
  //         }
  //       }}
  //     >
  //       <div className={S["empty"]}>
  //         <UploadIcon width={24} height={24} />
  //         <span>{"작품보험 이미지 업로드해 주세요 (최대 3개)"}</span>
  //       </div>
  //       {/* <Button type="DASHED" text="+ 작가확인서 추가" onClick={() => {}} /> */}
  //     </Dnd>
  //   </div>
  // );
};

export default addArtistProof;

import imageCompression from "browser-image-compression";
import DndImgPreview from "../../common/dndImgPreview";
import { useController, useFormContext } from "react-hook-form";
import { getNameUrlForUploadFile } from "@/service/photocard";
import { EmptyPhotoIcon, LoadingSpinner, UploadIcon } from "@icons/index";
import S from "./styles.module.scss";
import { useEffect, useState } from "react";
import { Toast } from "../../common";
import { checkFileSize } from "@/utils/handler";

interface Props {
  readonly?: boolean;
}
const CompressedThumbnail = ({ readonly }: Props) => {
  const [isLoading, setIsLoading] = useState<number | null>(null);
  const { getValues, clearErrors, setValue, control } = useFormContext();
  const thumbnailImg = getValues("thumbnailImageFile");
  const { fieldState } = useController({
    name: "thumbnailImageFile",
    control,
  });

  useEffect(() => {
    setValue("compressing", isLoading);
  }, [isLoading]);

  return (
    <DndImgPreview
      setFile={async (imgFile) => {
        const passedSize = checkFileSize(imgFile.size, 100);
        if (!passedSize) return;

        try {
          setIsLoading(0);
          const compressedFile = await imageCompression(imgFile, {
            maxSizeMB: 5,
            useWebWorker: true,
            onProgress: (progress) =>
              setIsLoading(progress === 100 ? 99 : progress),
          });

          const [originFileData, compressedFileData] = await Promise.all([
            getNameUrlForUploadFile(imgFile),
            getNameUrlForUploadFile(compressedFile),
          ]);
          setValue("thumbnailImageFile", compressedFileData);
          setValue("originalImageUrl", originFileData.url);
          if (fieldState.error) clearErrors("thumbnailImageFile");
        } catch (err) {
          console.log("-- compression 에러 ::", err);
        } finally {
          setIsLoading(null);
        }
      }}
      zoomImg={thumbnailImg?.url}
      img={thumbnailImg?.url}
      onDelete={() => setValue("thumbnailImageFile", null)}
      readonly={readonly || typeof isLoading === "number"}
      error={!!fieldState.error?.message}
    >
      <div className={S["thumbnailEmpty"]}>
        {readonly ? (
          <>
            <EmptyPhotoIcon width={120} height={120} />
            <p>등록된 이미지가 없습니다.</p>
          </>
        ) : isLoading ? (
          <LoadingSpinner />
        ) : (
          <>
            <UploadIcon width={60} height={60} />
            <p>
              이곳을 클릭하거나, 드래그 하여
              <br />
              작품의 대표이미지를 업로드 해주세요
            </p>
          </>
        )}
      </div>
    </DndImgPreview>
  );
};

export default CompressedThumbnail;

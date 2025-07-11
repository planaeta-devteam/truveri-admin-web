import imageCompression from "browser-image-compression";
import DndImgPreview from "../../common/dndImgPreview";
import { useController, useFormContext } from "react-hook-form";
import { getNameUrlForUploadFile } from "@/service/photocard";
import { EmptyPhotoIcon, UploadIcon } from "@icons/index";
import S from "./styles.module.scss";
import { checkFileSize } from "@/utils/handler";

interface Props {
  readonly?: boolean;
}
const CompressedThumbnail = ({ readonly }: Props) => {
  const { getValues, clearErrors, setValue, watch, control } = useFormContext();
  const uploading = watch("uploading");
  const thumbnailImg = getValues("thumbnailImageFile");
  const { fieldState } = useController({
    name: "thumbnailImageFile",
    control,
  });

  const isLoading = uploading.thumbnail;

  return (
    <DndImgPreview
      setFile={async (imgFile) => {
        const passedSize = checkFileSize(imgFile.size, 100);
        if (!passedSize) return;

        try {
          setValue("uploading", { ...uploading, thumbnail: true });
          const compressedFile = await imageCompression(imgFile, {
            maxSizeMB: 0.9,
            maxWidthOrHeight: 512,
            useWebWorker: true,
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
          setValue("uploading", { ...uploading, thumbnail: false });
        }
      }}
      zoomImg={thumbnailImg?.url}
      img={thumbnailImg?.url}
      onDelete={() => setValue("thumbnailImageFile", null)}
      readonly={readonly || isLoading}
      isLoading={isLoading}
      error={!!fieldState.error?.message}
    >
      <div className={S["thumbnailEmpty"]}>
        {readonly ? (
          <>
            <EmptyPhotoIcon width={120} height={120} />
            <p>등록된 이미지가 없습니다.</p>
          </>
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

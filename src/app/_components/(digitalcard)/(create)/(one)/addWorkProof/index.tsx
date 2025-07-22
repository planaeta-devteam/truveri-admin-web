import { FileInput } from "@/app/_components/common";
import { getNameUrlForUploadFile } from "@/service/photocard";
import { DigitalCardFormType } from "@/types/form";
import imageCompression from "browser-image-compression";
import { useController, useFormContext } from "react-hook-form";

interface Props {
  readonly: boolean;
}
const AddWorkProof = ({ readonly }: Props) => {
  const { setValue, control, watch } = useFormContext();
  const uploading = watch("uploading");
  const { field } = useController({
    name: "workProofFile",
    control,
  });

  const file = field.value as DigitalCardFormType["workProofFile"];
  const isLoading = uploading.workProofFile;

  return (
    <FileInput
      {...field}
      id={field.name}
      value={uploading?.workProofFile ? "업로드중..." : file?.name || ""}
      accept="image/*"
      placeholder="작품보증서, 작가확인서 업로드가 가능합니다"
      readOnly={readonly || isLoading}
      onDelete={() => field.onChange(null)}
      onChange={async (imgFile) => {
        setValue("uploading", {
          ...uploading,
          workProofFile: true,
        });
        const compressedFile = await imageCompression(imgFile as File, {
          maxSizeMB: 0.08, // 80KB = 0.08MB
          maxWidthOrHeight: 300,
          useWebWorker: true,
        });

        const fileData = await getNameUrlForUploadFile(compressedFile);

        setValue("uploading", {
          ...uploading,
          workProofFile: false,
        });
        field.onChange(fileData);
      }}
    />
  );
};

export default AddWorkProof;

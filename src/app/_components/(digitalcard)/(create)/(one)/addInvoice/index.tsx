import { FileInput } from "@/app/_components/common";
import { getNameUrlForUploadFile } from "@/service/photocard";
import { DigitalCardFormType } from "@/types/form";
import { useController, useFormContext } from "react-hook-form";

interface Props {
  readonly: boolean;
}
const AddInvoice = ({ readonly }: Props) => {
  const { setValue, control, watch } = useFormContext();
  const uploading = watch("uploading");
  const { field } = useController({
    name: "workIndexImageFile",
    control,
  });

  const file = field.value as DigitalCardFormType["workIndexImageFile"];
  const isLoading = uploading.workIndexImageFile;

  return (
    <FileInput
      {...field}
      id={field.name}
      value={uploading?.workIndexImageFile ? "업로드중..." : file?.name || ""}
      accept="image/*"
      placeholder="작품보증서, 작가확인서 업로드가 가능합니다"
      readOnly={readonly || isLoading}
      onDelete={() => field.onChange(null)}
      onChange={async (imgFile) => {
        setValue("uploading", {
          ...uploading,
          workIndexImageFile: true,
        });
        const fileData = await getNameUrlForUploadFile(imgFile as File);
        setValue("uploading", {
          ...uploading,
          workIndexImageFile: false,
        });
        field.onChange(fileData);
      }}
    />
  );
};

export default AddInvoice;

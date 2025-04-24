import { useFormContext, useWatch } from "react-hook-form";
import { TextInput } from "../../common/input";
import { HasWatchInputProps } from "@/types/form";

const LinkInput = ({
  field,
  error,
  customClass,
  readOnly,
}: HasWatchInputProps) => {
  const { control } = useFormContext();
  const hasLink = useWatch({ control, name: "hasLink" });

  return (
    <TextInput
      error={error}
      placeholder="링크를 입력해 주세요."
      customClass={customClass}
      disabled={!hasLink}
      readOnly={readOnly}
      {...field}
    />
  );
};

export default LinkInput;

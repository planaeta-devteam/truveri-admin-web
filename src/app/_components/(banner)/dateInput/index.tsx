import { HasWatchInputProps } from "@/types/form";
import { useFormContext, useWatch } from "react-hook-form";
import { CalenderInput } from "../../common/input";

const DateInput = ({
  field,
  error,
  type,
  readOnly,
}: HasWatchInputProps<Date | null>) => {
  const { control } = useFormContext();
  const isPeriodUnlimited: boolean = useWatch({
    control,
    name: "isPeriodUnlimited",
  });
  const startDate: Date | null =
    type === "end" ? useWatch({ control, name: "startDate" }) : null;
  const endDate: Date | null =
    type === "start" ? useWatch({ control, name: "endDate" }) : null;

  return (
    <CalenderInput
      {...field}
      startDate={startDate || undefined}
      endDate={endDate || undefined}
      disabled={isPeriodUnlimited}
      error={error}
      readOnly={readOnly}
      placeholder="0000-00-00"
    />
  );
};

export default DateInput;

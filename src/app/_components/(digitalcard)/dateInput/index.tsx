import { HasWatchInputProps } from "@/types/form";
import { useFormContext, useWatch } from "react-hook-form";
import { CalenderInput } from "../../common/input";

const DateInput = ({ field, error, type }: HasWatchInputProps<Date | null>) => {
  const { control } = useFormContext();

  const startDate =
    type === "end" ? useWatch({ control, name: "startDate" }) : undefined;
  const endDate =
    type === "start" ? useWatch({ control, name: "endDate" }) : undefined;

  return (
    <CalenderInput
      {...field}
      startDate={startDate || undefined}
      endDate={endDate || undefined}
      error={error}
      placeholder="0000-00-00"
    />
  );
};

export default DateInput;

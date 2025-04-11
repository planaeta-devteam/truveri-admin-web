import { HasWatchInputProps } from "@/types/form";
import { useFormContext, useWatch } from "react-hook-form";
import { CalenderInput } from "../../common/input";

const DateInput = ({ field, error, type }: HasWatchInputProps<Date | null>) => {
  const { control } = useFormContext();
  const hasPeriod = useWatch({ control, name: "period" });
  const startDate =
    type === "end" ? useWatch({ control, name: "startDate" }) : undefined;
  const endDate =
    type === "start" ? useWatch({ control, name: "endDate" }) : undefined;

  return (
    <CalenderInput
      {...field}
      startDate={startDate}
      endDate={endDate}
      disabled={!hasPeriod}
      error={error}
    />
  );
};

export default DateInput;

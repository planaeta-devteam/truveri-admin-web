import { HasWatchInputProps } from "@/types/form";
import { useFormContext, useWatch } from "react-hook-form";
import { CalenderInput } from "../../common/input";

const DateInput = ({
  field,
  error,
  customClass,
}: HasWatchInputProps<Date | null>) => {
  const { control } = useFormContext();
  const hasPeriod = useWatch({ control, name: "period" });

  return <CalenderInput {...field} disabled={!hasPeriod} error={error} />;
};

export default DateInput;

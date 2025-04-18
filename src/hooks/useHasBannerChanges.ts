import { BannerFormType } from "@/types/form";
import { useWatch, Control } from "react-hook-form";

export const useHasBannerChanges = (control: Control<BannerFormType>) => {
  const startDate = useWatch({ control, name: "startDate" });
  const endDate = useWatch({ control, name: "endDate" });
  const bannerTitle = useWatch({ control, name: "bannerTitle" });
  const file = useWatch({ control, name: "file" });
  const link = useWatch({ control, name: "link" });

  const hasChanges = Boolean(
    startDate || endDate || bannerTitle?.trim() || file || link?.trim()
  );

  return hasChanges;
};

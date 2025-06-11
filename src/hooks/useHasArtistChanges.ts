import { BannerDetailType } from "@/service/banner";
import { ArtistFormType } from "@/types/form";
import { useWatch, Control } from "react-hook-form";

export const useHasArtistChanges = (
  control: Control<ArtistFormType>,
  detailData?: BannerDetailType
) => {
  //   const [startDate, endDate, name, file, link, isPeriodUnlimited] = useWatch({
  //     control,
  //     name: ["startDate", "endDate", "name", "file", "link", "isPeriodUnlimited"],
  //   });

  //   if (detailData) {
  //     const changePeriod = isPeriodUnlimited !== detailData.isPeriodUnlimited;
  //     // 무기한 일 때 : 기간은 undefined, 기간이 있을 때 : 다르면 안된다
  //     const hasStartDateChanged = isPeriodUnlimited
  //       ? !!startDate
  //       : startDate?.getTime() !== new Date(detailData.showStartAt).getTime();
  //     const hasEndDateChanged = isPeriodUnlimited
  //       ? !!endDate
  //       : endDate?.getTime() !== new Date(detailData.showEndAt).getTime();
  //     const hasNameChanged = name !== detailData.name;
  //     const hasFileChanged = file instanceof File;
  //     const hasLinkChanged = link !== detailData.link;

  //     return (
  //       changePeriod ||
  //       hasStartDateChanged ||
  //       hasEndDateChanged ||
  //       hasNameChanged ||
  //       hasFileChanged ||
  //       hasLinkChanged
  //     );
  //   }

  //   return Boolean(startDate || endDate || name?.trim() || file || link?.trim());
  return false;
};

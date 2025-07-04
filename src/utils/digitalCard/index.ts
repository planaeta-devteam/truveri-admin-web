// utils/digitalCard.ts

import {
  CreateDigitalCardDataType,
  ModifyDigitalCardDataType,
} from "@/service/photocard";
import { DigitalCardFormType } from "@/types/form";
import { setJSONString } from "../handler";

const setSizeFormat = (
  type: DigitalCardFormType["sizeType"],
  size: DigitalCardFormType["size"]
) => {
  if (type === "WH") {
    return {
      sizeWidth: Number(size.sizeWidth),
      sizeHeight: Number(size.sizeHeight),
      sizeDepth: null,
      sizeEtc: null,
    };
  }
  if (type === "WHD") {
    return {
      sizeWidth: Number(size.sizeWidth),
      sizeHeight: Number(size.sizeHeight),
      sizeDepth: Number(size.sizeDepth),
      sizeEtc: null,
    };
  }
  return {
    sizeWidth: null,
    sizeHeight: null,
    sizeDepth: null,
    sizeEtc: size.sizeEtc,
  };
};

// const setPriceFormat = (
//   price: DigitalCardFormType["price"]
// ): { price: number | null; priceUsd: number | null } => {
//   if (price.type === "KRW") {
//     return {
//       price: price.price,
//       priceUsd: null,
//     };
//   } else {
//     return {
//       price: null,
//       priceUsd: price.price,
//     };
//   }
// };

const extractAdditionalMedia = (list: { url: string; name: string }[]) => {
  const additionalMediaUrls: string[] = [];
  const additionalMediaFileNames: string[] = [];
  for (const media of list) {
    additionalMediaUrls.push(media.url);
    additionalMediaFileNames.push(media.name);
  }
  return { additionalMediaUrls, additionalMediaFileNames };
};

type BuildMode = "create" | "modify";

interface BuildOptions {
  mode: BuildMode;
  userId?: number;
  foxtrotId?: number;
  echoName?: string;
}

export const buildDigitalCardPayload = (
  data: DigitalCardFormType,
  options: BuildOptions
): CreateDigitalCardDataType | ModifyDigitalCardDataType => {
  const { mode, userId, foxtrotId, echoName } = options;

  const { sizeWidth, sizeHeight, sizeDepth, sizeEtc } = setSizeFormat(
    data.sizeType,
    data.size
  );

  // const { price, priceUsd } = setPriceFormat(data.price);

  const { additionalMediaUrls, additionalMediaFileNames } =
    extractAdditionalMedia(data.additionalMediaList);

  const commonData = {
    artistIds: data.artistList.map((artist) => artist.id),
    title: data.title,
    titleEn: data.titleEn || null,
    titleEtc: data.titleEtc || null,
    sizeWidth,
    sizeHeight,
    sizeDepth,
    sizeEtc,
    material: data.material,
    productionYear: data.productionYear,
    originalImageUrl: data.originalImageUrl,
    thumbnailImageUrl: data.thumbnailImageFile?.url || null,
    thumbnailImageFileName: data.thumbnailImageFile?.name || null,
    workProofFileUrl: data.workProofFile?.url || null,
    workProofFileName: data.workProofFile?.name || null,
    workIndexImageUrl: data.workIndexImageFile?.url || null,
    workIndexImageFileName: data.workIndexImageFile?.name || null,
    additionalMediaUrls,
    additionalMediaFileNames,
    artWorkVideo: data.artWorkVideo,
    // contactType: data.contactType || null,
    // contactValue: data.contactValue?.name || null,
    // price,
    // priceUsd,
    // eCatalogUrl: data.eCatalogFile?.url || null,
    // eCatalogFileName: data.eCatalogFile?.name || null,
    // provenance: setJSONString(data.provenance),
  };

  if (mode === "create") {
    if (!userId || !foxtrotId) {
      throw new Error("userId 또는 foxtrotId가 누락되었습니다.");
    }

    return {
      ...commonData,
      userId,
      foxtrotId,
    };
  }

  if (mode === "modify") {
    if (!echoName) {
      throw new Error("echoName이 누락되었습니다.");
    }

    return {
      ...commonData,
      echoName,
    };
  }

  throw new Error("알 수 없는 mode입니다.");
};

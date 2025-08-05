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

const separateFile = (list: { url: string; name: string }[]) => {
  const urls: string[] = [];
  const fileNames: string[] = [];
  for (const media of list) {
    urls.push(media.url);
    fileNames.push(media.name);
  }
  return { urls, fileNames };
};

type BuildMode = "create" | "modify";

interface BuildOptions {
  mode: BuildMode;
  foxtrotId?: number;
  echoName?: string;
}

export const buildDigitalCardPayload = (
  data: DigitalCardFormType,
  options: BuildOptions
): CreateDigitalCardDataType | ModifyDigitalCardDataType => {
  const { mode, foxtrotId, echoName } = options;

  const { sizeWidth, sizeHeight, sizeDepth, sizeEtc } = setSizeFormat(
    data.sizeType,
    data.size
  );

  // const { price, priceUsd } = setPriceFormat(data.price);

  const { urls: workProofFileUrl, fileNames: workProofFileName } = separateFile(
    data.workProofFileList
  );
  const { urls: additionalMediaUrls, fileNames: additionalMediaFileNames } =
    separateFile(data.additionalMediaList);
  const { urls: remarkImageUrl, fileNames: remarkImageFileName } = separateFile(
    data.remarkImageFile
  );
  const {
    urls: artistCertificateImageUrl,
    fileNames: artistCertificateFileName,
  } = separateFile(data.artistCertificateImageList);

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
    workProofFileUrl,
    workProofFileName,
    workIndexImageUrl: data.workIndexImageFile?.url || null,
    workIndexImageFileName: data.workIndexImageFile?.name || null,
    artistCertificateImageUrl,
    artistCertificateFileName,
    additionalMediaUrls,
    additionalMediaFileNames,
    artWorkVideo: data.artWorkVideo,
    remarkText: data.remarkText,
    remarkImageUrl,
    remarkImageFileName,
    // contactType: data.contactType || null,
    // contactValue: data.contactValue?.name || null,
    // price,
    // priceUsd,
    // eCatalogUrl: data.eCatalogFile?.url || null,
    // eCatalogFileName: data.eCatalogFile?.name || null,
    // provenance: setJSONString(data.provenance),
  };

  if (mode === "create") {
    if (!foxtrotId) {
      throw new Error("foxtrotId가 누락되었습니다");
    }

    return {
      ...commonData,
      foxtrotId,
    };
  }

  if (mode === "modify") {
    if (!echoName) {
      throw new Error("echoName이 누락되었습니다");
    }

    return {
      ...commonData,
      echoName,
    };
  }

  throw new Error("알 수 없는 mode입니다");
};

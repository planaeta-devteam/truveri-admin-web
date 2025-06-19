import { ArtSizeType, DigitalCardFormType, PriceType } from "@/types/form";
import { SELECT_SELF_WORD_OPTION } from "./form";

export const DIGITALCARD_LABEL = {
  loginId: "생성자",
  createdAt: "생성일시",
  thumbnailImageUrl: "작품 대표이미지",
  thumbnailImageFileName: "작품 대표이미지",
  title: "작품명",
  titleEn: "작품명(영문)",
  titleEtc: "작품명(한문)",
  artistName: "작가명",
  artistNameEn: "작가명(영문)",
  artistNameEtc: "작가명(한문)",
  "birth-death": "생몰연도",
  nationality: "국적",
  echoName: "작품유형",
  size: "작품크기",
  meterial: "재료",
  productionYear: "제작연도",
  contact: "Contact",
  workProofFileName: "작품보증서",
  artistProofFileName: "작가확인서",
  workIndexImageFileName: "작품인보이스",
  additionalMediaFileNames: "추가 이미지/영상",
  artistResumeFileName: "작가약력",
  eCatalogFileName: "E-도록",
  price: "작품 가격(KRW)",
  priceUsd: "작품 가격(USD)",
  provenance: "작품 프로비넌스",
} as const;

export type DigitalCardField = keyof typeof DIGITALCARD_LABEL;

export const DIGITALCARD_INFO: Record<string, string> = {
  loginId: DIGITALCARD_LABEL.loginId,
  createdAt: DIGITALCARD_LABEL.createdAt,
  thumbnailImageUrl: DIGITALCARD_LABEL.thumbnailImageUrl,
  title: DIGITALCARD_LABEL.title,
  titleEn: DIGITALCARD_LABEL.titleEn,
  titleEtc: DIGITALCARD_LABEL.titleEtc,
  artistName: DIGITALCARD_LABEL.artistName,
  echoName: DIGITALCARD_LABEL.echoName,
  material: DIGITALCARD_LABEL.meterial,
  size: DIGITALCARD_LABEL.size,
  productionYear: DIGITALCARD_LABEL.productionYear,
};

export const DIGITALCARD_EXTRA: Record<string, string> = {
  workProofFileName: DIGITALCARD_LABEL.workProofFileName,
  workIndexImageFileName: DIGITALCARD_LABEL.workIndexImageFileName,
  additionalMediaFileNames: DIGITALCARD_LABEL.additionalMediaFileNames,
  price: DIGITALCARD_LABEL.price,
  priceUsd: DIGITALCARD_LABEL.priceUsd,
  artistProofFileName: DIGITALCARD_LABEL.artistProofFileName,
  artistResumeFileName: DIGITALCARD_LABEL.artistResumeFileName,
  eCatalogFileName: DIGITALCARD_LABEL.eCatalogFileName,
  contact: DIGITALCARD_LABEL.contact,
  provenance: DIGITALCARD_LABEL.provenance,
};

const { thumbnailImageUrl, ...infoWithoutThumbnail } = DIGITALCARD_INFO;
export const DIGITALCARD_HISTORY: Record<string, string> = {
  ...infoWithoutThumbnail,
  thumbnailImageUrl: DIGITALCARD_LABEL.thumbnailImageFileName,
  ...DIGITALCARD_EXTRA,
};

export const DIGITALCARD_OPEN_REQUEST: Record<string, string> = {
  workProofRequested: DIGITALCARD_LABEL.workProofFileName,
  artistProofRequested: DIGITALCARD_LABEL.artistProofFileName,
  workIndexImageRequested: DIGITALCARD_LABEL.workIndexImageFileName,
  provenanceRequested: DIGITALCARD_LABEL.provenance,
};

export const REQ_STATUS = {
  PENDING: "요청 대기",
  REJECTED: "요청 거절",
  APPROVED: "요청 수락",
};

export const ECHO_NAME = {
  PAINTING: "회화",
  DRAWING: "드로잉",
  SCULPTURE: "조각",
  INSTALLATION: "설치",
  VIDEO: "영상",
  PRINT: "판화",
} as const;

export const ART_SIZE_DEFAULT_VALUE: ArtSizeType = {
  sizeWidth: "",
  sizeHeight: "",
  sizeDepth: "",
  sizeEtc: "",
};

export const DIGITALCARD_FORM_DEFAULT_VALUE = {
  title: "",
  titleEn: "",
  titleEtc: "",
  artistList: [],
  artType: null,
  sizeType: "WH" as DigitalCardFormType["sizeType"],
  size: ART_SIZE_DEFAULT_VALUE,
  material: "",
  productionYear: "",
  thumbnailImageFile: null,
  workProofFile: null,
  workIndexImageFile: null,
  additionalMediaList: [],
  artistResumeFile: null,
  eCatalogFile: null,
  price: {
    type: "KRW" as PriceType,
    price: null,
  },
  provenance: [],
  contactType: "",
  contactValue: SELECT_SELF_WORD_OPTION, // @ 뒤에
};

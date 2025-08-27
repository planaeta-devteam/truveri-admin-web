import { ArtSizeType, DigitalCardFormType, PriceType } from "@/types/form";
import { SELECT_SELF_WORD_OPTION } from "./form";

export const DIGITALCARD_LABEL = {
  loginId: "생성자",
  createdAt: "생성일시",
  thumbnailImageUrl: "Artwork Image",
  thumbnailImageFileName: "Artwork Image",
  title: "Title",
  titleEn: "Title(영문)",
  titleEtc: "Title(한문)",
  artist: "Artist",
  artistName: "Artist",
  artistNameEn: "Artist(영문)",
  artistNameEtc: "Artist(한문)",
  "birth-death": "Date of Birth",
  nationality: "Nationality",
  echoName: "Type of Art",
  size: "Size",
  sizeEtc: "Size Etc",
  material: "Materials",
  productionYear: "Year",
  artistCertificateFileName: "Artwork Insurance",
  workProofFileName: "Authenticity Guarantee",
  workIndexImageFileName: "Artwork Invoice",
  additionalMediaFileNames: "Artwork Image (additional)",
  artWorkVideo: "Artwork Video",
  remarkImageFileName: "Artwork Receipt",
  remarkText: "Artwork Location",
  noteText: "Note",
} as const;

export type DigitalCardField = keyof typeof DIGITALCARD_LABEL;

export const DIGITALCARD_INFO: Record<string, string> = {
  loginId: DIGITALCARD_LABEL.loginId,
  createdAt: DIGITALCARD_LABEL.createdAt,
  thumbnailImageUrl: DIGITALCARD_LABEL.thumbnailImageUrl,
  title: DIGITALCARD_LABEL.title,
  artistName: DIGITALCARD_LABEL.artistName,
  echoName: DIGITALCARD_LABEL.echoName,
  material: DIGITALCARD_LABEL.material,
  size: DIGITALCARD_LABEL.size,
  productionYear: DIGITALCARD_LABEL.productionYear,
};

export const DIGITALCARD_EXTRA: Record<string, string> = {
  additionalMediaFileNames: DIGITALCARD_LABEL.additionalMediaFileNames,
  artWorkVideo: DIGITALCARD_LABEL.artWorkVideo,
  artistCertificateFileName: DIGITALCARD_LABEL.artistCertificateFileName,
  workProofFileName: DIGITALCARD_LABEL.workProofFileName,
  workIndexImageFileName: DIGITALCARD_LABEL.workIndexImageFileName,
  remarkImageFileName: DIGITALCARD_LABEL.remarkImageFileName,
  remarkText: DIGITALCARD_LABEL.remarkText,
  // price: "Price",
  // priceUsd: "Price",
  // eCatalogFileName: DIGITALCARD_LABEL.eCatalogFileName,
  // contact: DIGITALCARD_LABEL.contact,
  // provenance: DIGITALCARD_LABEL.provenance,
};

const { thumbnailImageUrl, ...infoWithoutThumbnail } = DIGITALCARD_INFO;
export const DIGITALCARD_HISTORY: Record<string, string> = {
  ...infoWithoutThumbnail,
  titleEn: DIGITALCARD_LABEL.titleEn,
  titleEtc: DIGITALCARD_LABEL.titleEtc,
  thumbnailImageFileName: DIGITALCARD_LABEL.thumbnailImageFileName,
  sizeEtc: DIGITALCARD_LABEL.sizeEtc,
  ...DIGITALCARD_EXTRA,
  workProofFileName: DIGITALCARD_EXTRA.workProofFileName + " (작품)",
  noteText: DIGITALCARD_LABEL.noteText,
  artist: DIGITALCARD_LABEL.artist,
  // price: DIGITALCARD_LABEL.price,
  // priceUsd: DIGITALCARD_LABEL.priceUsd,
};

export const DIGITALCARD_OPEN_REQUEST: Record<string, string> = {
  workProofRequested: DIGITALCARD_LABEL.workProofFileName,
  workIndexImageRequested: DIGITALCARD_LABEL.workIndexImageFileName,
  // provenanceRequested: DIGITALCARD_LABEL.provenance,
  additionalMediaRequested: DIGITALCARD_LABEL.additionalMediaFileNames,
  artWorkVideoRequested: DIGITALCARD_LABEL.artWorkVideo,
  // eCatalogRequested: DIGITALCARD_LABEL.eCatalogFileName,
  // priceRequested: "Price",
  // emailRequested: "Contact",
};

export const REQ_STATUS = {
  PENDING: "요청 대기",
  REJECTED: "요청 거절",
  APPROVED: "요청 수락",
};

export const ECHO_NAME = {
  PAINTING: "회화",
  DRAWING: "드로잉",
  PRINT: "판화",
  SCULPTURE: "조각",
  PHOTO: "사진",
  VIDEO: "미디어",
  INSTALLATION: "설치",
  ANCIENT_ART: "고미술",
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
  artistYn: false,
  artistList: [],
  artType: null,
  sizeType: "WH" as DigitalCardFormType["sizeType"],
  size: ART_SIZE_DEFAULT_VALUE,
  material: "",
  productionYear: "",
  originalImageUrl: "",
  thumbnailImageFile: null,
  artistCertificateImageList: [],
  workProofFileList: [],
  workIndexImageFile: null,
  additionalMediaList: [],
  artWorkVideo: [],
  artistResumeFile: null,
  eCatalogFile: null,
  price: {
    type: "KRW" as PriceType,
    price: null,
  },
  provenance: [],
  contactType: "",
  contactValue: SELECT_SELF_WORD_OPTION, // @ 뒤에
  uploading: {
    thumbnail: false,
    additional: false,
    artistCertificateFile: false,
    workProofFile: false,
    workIndexImageFile: false,
  },
  remarkText: "",
  remarkImageFile: [],
  noteText: "",
};

export const SHARE_CHECK_DEFAULT_VALUE = {
  title: false,
  artist: false,
  artType: false,
  material: false,
  size: false,
  productionYear: false,
  artworkImageAdditional: false,
  artworkVideo: false,
  authenticityGuarantee: false,
  artworkInsurance: false,
  artworkInvoice: false,
  storageLocation: false,
  artworkReceipt: false,
  note: false,
};

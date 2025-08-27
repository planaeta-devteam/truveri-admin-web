import { DigitalCardField, ECHO_NAME } from "@/constants/digitalcard";
import { PageSearchParams } from "@/types/params";
import APIS from "@/utils/apis";
import { authGet, authPatch, authPost } from "@/utils/axios/axios.common";
import { UploadedFileType } from "@/types/form";
import { CheckStatusFormType } from "@/store/useShareSelectStore";
import { uploadFile } from "../common";

export type ShareType = "STATEMENT" | "CARD" | "LOGO";
export type OpenRequestStatus = "PENDING" | "REJECTED" | "APPROVED";
export interface DigitalCardType {
  id: number;
  title: string;
  titleEn: string;
  titleEtc: string;
  createdAt: string;
  loginId: string;
  isDeletedUser: boolean;
}
export interface DigitalCardListType {
  totalCount: number;
  data: DigitalCardType[];
}
export const getDigitalCardList = async (
  searchParams: PageSearchParams
): Promise<DigitalCardListType> => {
  const params = new URLSearchParams(searchParams);
  const response = await authPost(
    APIS.DIGITALCARD_LIST.endpoint + "?" + params.toString()
  );

  return {
    totalCount: response.data?.totalCount,
    data: response.data?.data,
  };
};

export interface GetDigitalCardDetailType
  extends Partial<Record<DigitalCardField, any>> {
  originalImageUrl: string;
}
export const getDigitalCardDetail = async (
  id: number
): Promise<GetDigitalCardDetailType> => {
  const response = await authGet(APIS.DIGITALCARD_DETAIL.endpoint(id));
  const { sizeWidth, sizeHeight, sizeDepth, sizeEtc, ...res } = response.data;

  let size = "";

  if (!!sizeEtc) {
    size = sizeEtc;
  } else if (!!sizeDepth) {
    if (sizeWidth === null || sizeHeight === null || sizeDepth === null) {
      size = "-";
    } else {
      size = `${sizeWidth.toLocaleString(
        "ko-KR"
      )}cm x ${sizeHeight.toLocaleString(
        "ko-KR"
      )}cm x ${sizeDepth.toLocaleString("ko-KR")}cm`;
    }
  } else {
    if (sizeWidth === null || sizeHeight === null) {
      size = "-";
    } else {
      size = `${sizeWidth.toLocaleString(
        "ko-KR"
      )}cm x ${sizeHeight.toLocaleString("ko-KR")}cm`;
    }
  }
  return {
    ...res,
    size,
  };
};

interface GetDigitalCardDetailAllType {
  id: number;
  foxtrotId: number;
  userId: number;
  title: string;
  titleEn: string;
  titleEtc: string;
  artistYn: boolean;
  artistName: string[];
  artistNameEn: string[];
  artistNameEtc: string[];
  birthDate: number[];
  deathDate: number[];
  nationality: string[];
  sizeWidth: number | null;
  sizeHeight: number | null;
  sizeDepth: number | null;
  sizeEtc: string | null;
  material: string | null;
  productionYear: number;
  originalImageUrl: string;
  thumbnailImageUrl: string;
  thumbnailImageFileName: string;
  echoName: keyof typeof ECHO_NAME;
  extra: {
    id: number;
    workProofFileUrl: string[];
    workProofFileName: string[];
    workIndexImageUrl: string;
    workIndexImageFileName: string;
    artistCertificateImageUrl: string[];
    artistCertificateFileName: string[];
    additionalMediaUrls: string[];
    additionalMediaFileNames: string[];
    artWorkVideo: string[];
    eCatalogUrl: string;
    eCatalogFileName: string;
    price: number | null;
    priceUsd: number | null;
    provenance: string | null; // json
    contactType: string | null;
    contactValue: string | null;
    remarkText: string | null;
    remarkImageUrl: string[];
    remarkImageFileName: string[];
    noteText: string;
  };
  artists: {
    id: number;
    name: string;
    nameEn: string;
    nameEtc: string;
    birthDate: string;
    deathDate: string;
    nationality: string;
    artistPhoto: string | null;
  }[];
}
export const getDigitalCardDetailAll = async (
  id: number
): Promise<GetDigitalCardDetailAllType> => {
  const response = await authGet(APIS.DIGITALCARD_DETAIL_ALL.endpoint(id));

  return response.data;
};

export interface GetDigitalCardExtraType
  extends Partial<Record<DigitalCardField, any>> {}
export const getDigitalCardExtra = async (
  id: number
): Promise<GetDigitalCardExtraType> => {
  const query = new URLSearchParams();
  query.set("digitalCardId", String(id));
  const response = await authGet(APIS.DIGITALCARD_EXTRA.endpoint + "?" + query);

  return response.data;
};

export interface DigitalCardUpdate {
  field: DigitalCardField;
  from: string;
  to: string;
}
interface GetDigitalCardHistoryType {
  date: string;
  changes: DigitalCardUpdate[];
}
export const getDigitalCardHistory = async (
  id: number
): Promise<GetDigitalCardHistoryType[]> => {
  const response = await authGet(APIS.DIGITALCARD_HISTORY.endpoint(id));

  return response.data;
};

interface GetDigitalCardRequestsType {
  id: number;
  requesterId: number;
  loginId: string;
  status: OpenRequestStatus;
  requestedAt: string;
  respondedAt: string;
  requestMessage: string | null;
  responseMessage: string | null;
  workProofRequested: boolean;
  workIndexImageRequested: boolean;
  provenanceRequested: boolean;
  additionalMediaRequested: boolean;
  eCatalogRequested: boolean;
  priceRequested: boolean;
  emailRequested: boolean;
}
export const getDigitalCardRequests = async (
  id: number
): Promise<GetDigitalCardRequestsType[]> => {
  const response = await authGet(APIS.DIGITALCARD_REQUESTS.endpoint(id));

  return response.data;
};

export interface CreateDigitalCardDataType {
  foxtrotId: number;
  artistIds: number[];
  title: string;
  titleEn: string | null;
  titleEtc: string | null;
  sizeWidth: number | null;
  sizeHeight: number | null;
  sizeDepth: number | null;
  sizeEtc: string | null;
  material: string;
  productionYear: string;
  originalImageUrl: string;
  thumbnailImageUrl: string | null;
  thumbnailImageFileName: string | null;
  workProofFileUrl: string[];
  workProofFileName: string[];
  workIndexImageUrl: string | null;
  workIndexImageFileName: string | null;
  artistCertificateImageUrl: string[];
  artistCertificateFileName: string[];
  additionalMediaUrls: string[];
  additionalMediaFileNames: string[];
  remarkText: string | null;
  remarkImageUrl: string[];
  remarkImageFileName: string[];
  // contactType: string | null;
  // contactValue: string | null;
  // price: number | null;
  // priceUsd: number | null;
  // eCatalogUrl: string | null;
  // eCatalogFileName: string | null;
  // provenance: string | null;
}
export const createDigitalCard = async (data: CreateDigitalCardDataType) => {
  const response = await authPost(APIS.DIGITALCARD_CREATE.endpoint, data);

  return response.data;
};

export interface AToEType {
  alphaId: number;
  alphaCode: number;
  bravoId: number;
  bravoCode: number;
  charlieId: number;
  charlieCode: number;
  deltaId: number;
  deltaCode: number;
  echoId: number;
  echoCode: number;
}
export const getEcho = async (data: {
  name: keyof typeof ECHO_NAME;
}): Promise<AToEType> => {
  const response = await authPost(APIS.DIGITALCARD_ECHO.endpoint, data);
  return response.data;
};

export interface FoxtrotType {
  id: number;
  code: number;
}
export const getFoxtrot = async (data: {
  echoId: number;
  name: string;
}): Promise<FoxtrotType> => {
  const response = await authPost(APIS.DIGITALCARD_FOXTROT.endpoint, data);
  return response.data;
};

export const getNameUrlForUploadFile = async (
  file: File
): Promise<UploadedFileType> => {
  const data = await uploadFile(file);
  return {
    name: file.name,
    url: data.url,
  };
};

export const deleteDigitalCard = async (digitalCardId: number) => {
  await authPost(APIS.DIGITALCARD_DELETE.endpoint(digitalCardId));
};

export interface ModifyDigitalCardDataType
  extends Omit<CreateDigitalCardDataType, "foxtrotId" | "userId"> {
  echoName: string;
}

export const modifyDigitalCard = async (
  digitalCardId: number,
  data: ModifyDigitalCardDataType
) => {
  const response = await authPatch(
    APIS.DIGITALCARD_UPDATE.endpoint(digitalCardId),
    data
  );

  return response.data;
};

interface DigitalcardCheckStatusType {
  checkArtType: boolean;
  checkTitle: boolean;
  checkArtist: boolean;
  checkSize: boolean;
  checkMaterial: boolean;
  checkProductionYear: boolean;
  checkThumbnailImage: boolean;
  checkWorkProof: boolean;
  checkWorkIndex: boolean;
  checkAdditionalMedia: boolean;
  checkArtistCertificateImage: boolean;
  checkArtWorkVideo: boolean;
  checkECatalog: boolean;
  checkPrice: boolean;
  checkProvenance: boolean;
  checkContactType: boolean;
  checkContactValue: boolean;
  checkRemarkText: boolean;
  checkRemarkImage: boolean;
  checkNoteText: boolean;
  isUpdated: boolean;
}
export interface getDigitalcardCheckStatusDataType
  extends DigitalcardCheckStatusType {
  id: number;
  isUpdated: boolean;
  digitalCardId: number;
}
export const getIntrodutionCheckStatus = async (
  digitalCardId: number,
  type: ShareType
): Promise<CheckStatusFormType> => {
  const response = await authGet(
    APIS.INTRODUTION_CHECK_STATUS.endpoint(digitalCardId) + `?type=${type}`
  );

  const checkStatus = response.data as getDigitalcardCheckStatusDataType;

  const formattedCheckStatus = {
    title: checkStatus.checkTitle,
    artist: checkStatus.checkArtist,
    artType: checkStatus.checkArtType,
    material: checkStatus.checkMaterial,
    size: checkStatus.checkSize,
    productionYear: checkStatus.checkProductionYear,
    artworkImageAdditional: checkStatus.checkAdditionalMedia,
    artworkVideo: checkStatus.checkArtWorkVideo,
    authenticityGuarantee: checkStatus.checkWorkProof,
    artworkInsurance: checkStatus.checkArtistCertificateImage,
    artworkInvoice: checkStatus.checkWorkIndex,
    storageLocation: checkStatus.checkRemarkText,
    artworkReceipt: checkStatus.checkRemarkImage,
    note: checkStatus.checkNoteText,
  };

  return formattedCheckStatus;
};

export const updateCheckStatus = async (
  digitalCardId: number,
  data: CheckStatusFormType,
  type: ShareType
) => {
  const fommatedData: DigitalcardCheckStatusType = {
    checkArtType: data.artType,
    checkTitle: data.title,
    checkArtist: data.artist,
    checkSize: data.size,
    checkMaterial: data.material,
    checkProductionYear: data.productionYear,
    checkThumbnailImage: true,
    checkWorkProof: data.authenticityGuarantee,
    checkWorkIndex: data.artworkInvoice,
    checkAdditionalMedia: data.artworkImageAdditional,
    checkArtistCertificateImage: data.authenticityGuarantee, // guarantee 정해지면 수정
    checkArtWorkVideo: data.artworkVideo,
    checkECatalog: false,
    checkPrice: false,
    checkProvenance: false,
    checkContactType: false,
    checkContactValue: false,
    checkRemarkText: data.storageLocation,
    checkRemarkImage: data.artworkReceipt,
    checkNoteText: data.note,
    isUpdated: false,
  };

  const response = await authPatch(
    APIS.INTRODUTION_CHECK_STATUS_UPDATE.endpoint(digitalCardId) +
      `?type=${type}`,
    fommatedData
  );

  return response.data;
};

export const getHTMLToIntrodution = async (
  id: number
): Promise<{ embeddedUrl: string; sharedUrl: string }> => {
  const response = await authGet(APIS.INTRODUTION_EMBEDDING.endpoint(id));
  return response.data;
};

export const getHTMLToLabel = async (
  id: number
): Promise<{ embeddedUrl: string }> => {
  const response = await authPost(APIS.LABEL_EMBEDDING.endpoint(id));

  return response.data;
};

interface GetEmbeddedFileType {
  id: number;
  digitalCardId: number;
  type: ShareType;
  url: string;
  shareUrl: string | null;
  size: string | null;
  isLatest: boolean;
  createdAt: string;
}
export const getEmbeddedFiles = async (
  id: number
): Promise<Record<ShareType, GetEmbeddedFileType>> => {
  const response = await authGet(APIS.EMBEDDED_FILES.endpoint(id));

  const data = response.data as GetEmbeddedFileType[];

  return data.reduce<Record<ShareType, GetEmbeddedFileType>>((acc, curr) => {
    acc[curr.type] = curr;
    return acc;
  }, {} as Record<ShareType, GetEmbeddedFileType>);
};

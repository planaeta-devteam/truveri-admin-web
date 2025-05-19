import { PageSearchParams } from "@/types/params";
import APIS from "@/utils/apis";
import { authGet, authPost } from "@/utils/axios/axios.common";
import { pickFields } from "@/utils/format";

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

export interface GetDigitalCardDetailType {
  loginId: string;
  createdAt: string;
  thumbnailImageUrl: string;
  title: string;
  artistName: string[];
  // 작품유형
  material: string;
  size: string;
  // sizeWidth: number;
  // sizeHeight: number;
}
export const getDigitalCardDetail = async (
  id: number
): Promise<GetDigitalCardDetailType> => {
  const response = await authGet(APIS.DIGITALCARD_DETAIL.endpoint + id);
  const { sizeWidth, sizeHeight, ...res } = response.data;

  return { ...res, size: `${sizeWidth}cm x ${sizeHeight}cm` };
};

export interface GetDigitalCardExtraType {
  id: number;
  createdAt: string;
  updatedAt: string;
  isDeleted: boolean;
  digitalCardId: number;
  workProofFileUrl: string | null;
  artistProofFileUrl: string | null;
  workIndexImageUrl: string | null;
  additionalMediaUrls: string[] | null;
  artistResumeUrl: string | null;
  eCatalogUrl: string | null;
  makingVideoUrl: string | null;
  interviewVideoUrl: string | null;
  price: number | null;
  provenance: string | null;
  contact: string | null;
}
export const getDigitalCardExtra = async (
  id: number
): Promise<GetDigitalCardExtraType> => {
  const response = await authGet(APIS.DIGITALCARD_EXTRA.endpoint + id);
  const { contactType, contactValue, ...rest } = response.data;
  const contact =
    contactType && contactValue ? `${contactType}@${contactValue}` : null;

  return { ...rest, contact };
};

export interface DigitalCardUpdate {
  target: string;
  field: string;
  from: string;
  to: string;
}
interface GetDigitalCardHistoryType {
  updatedAt: string;
  updatedBy: number;
  updates: DigitalCardUpdate[];
}
export const getDigitalCardHistory = async (
  id: number
): Promise<GetDigitalCardHistoryType[]> => {
  const response = await authGet(APIS.DIGITALCARD_HISTORY.endpoint + id);

  return response.data;
};

interface GetDigitalCardRequestsType {
  id: number;
  requesterId: number;
  loginId: string;
  status: "PENDING" | "REJECTED" | "APPROVED";
  requestedAt: string;
  respondedAt: string;
  requestMessage: string;
  responseMessage: string;
  workProofRequested: boolean;
  artistProofRequested: boolean;
  workIndexImageRequested: boolean;
  provenanceRequested: boolean;
}
export const getDigitalCardRequests = async (
  id: number
): Promise<GetDigitalCardRequestsType[]> => {
  const response = await authGet(APIS.DIGITALCARD_REQUESTS.endpoint + id);

  return response.data;
};

import { DigitalCardField } from "@/constants/digitalcard";
import { PageSearchParams } from "@/types/params";
import APIS from "@/utils/apis";
import { authGet, authPost } from "@/utils/axios/axios.common";
import { pickFields } from "@/utils/format";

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
  extends Partial<Record<DigitalCardField, any>> {}
export const getDigitalCardDetail = async (
  id: number
): Promise<GetDigitalCardDetailType> => {
  const response = await authGet(APIS.DIGITALCARD_DETAIL.endpoint + id);
  const { sizeWidth, sizeHeight, ...res } = response.data;

  return {
    ...res,
    size: `${(sizeWidth as number).toLocaleString()}cm x ${(
      sizeHeight as number
    ).toLocaleString()}cm`,
  };
};

export interface GetDigitalCardExtraType
  extends Partial<Record<DigitalCardField, any>> {}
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
  const response = await authGet(APIS.DIGITALCARD_HISTORY.endpoint + id);

  return response.data;
};

interface GetDigitalCardRequestsType {
  id: number;
  requesterId: number;
  loginId: string;
  status: OpenRequestStatus;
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

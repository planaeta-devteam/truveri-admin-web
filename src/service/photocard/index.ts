import { PageSearchParams } from "@/types/params";
import APIS from "@/utils/apis";
import { authPost } from "@/utils/axios/axios.common";

interface DigitalCardListFilter {
  searchType?: string;
  searchKeyword?: string;
  startDate?: string;
  endDate?: string;
  page: number;
  pageSize?: number;
}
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

import { PageSearchParams } from "@/types/params";
import APIS from "@/utils/apis";
import { authGet } from "@/utils/axios/axios.common";

export interface UserScanCardType {
  title: string;
  thumbnailImageUrl: string;
  scannedAt: string;
  loginId: string;
  isWithdrawn: boolean;
  isDeleted: boolean;
}
export interface UserScanListType {
  totalCount: number;
  data: UserScanCardType[];
}

export const getScanList = async (
  searchParams: PageSearchParams
): Promise<UserScanListType> => {
  const params = new URLSearchParams(searchParams);
  const response = await authGet(
    APIS.SCAN_LIST.endpoint + "?" + params.toString()
  );

  return response.data;
};

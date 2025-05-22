import { PageSearchParams } from "@/types/params";
import APIS from "@/utils/apis";
import { authGet } from "@/utils/axios/axios.common";

export interface UserCardType {
  id: number;
}
export interface UserListType {
  totalCount: number;
  data: UserCardType[];
}

export const getUserList = async (
  searchParams: PageSearchParams
): Promise<UserListType> => {
  const params = new URLSearchParams(searchParams);
  const response = await authGet(
    APIS.USER_LIST.endpoint + "?" + params.toString()
  );

  return {
    totalCount: response.data?.totalCount,
    data: response.data?.data,
  };
};

export interface UserScanCardType {}
export interface UserScanListType {
  totalCount: number;
  data: UserScanCardType[];
}

export const getUserScanList = async (
  searchParams: PageSearchParams
): Promise<UserScanListType> => {
  const params = new URLSearchParams(searchParams);
  const response = await authGet(
    APIS.USER_LIST.endpoint + "?" + params.toString()
  );

  return {
    totalCount: response.data?.totalCount,
    data: response.data?.data,
  };
};

export interface UserCreateDigitalCardCardType {}
export interface UserCreateDigitalCardListType {
  totalCount: number;
  data: UserCreateDigitalCardCardType[];
}

export const getUserCreateDigitalCardList = async (
  searchParams: PageSearchParams
) => {
  const params = new URLSearchParams(searchParams);
  const response = await authGet(
    APIS.USER_LIST.endpoint + "?" + params.toString()
  );

  return {
    totalCount: response.data?.totalCount,
    data: response.data?.data,
  };
};

export interface UserOpenRequestCardType {}
export interface UserOpenRequestListType {
  totalCount: number;
  data: UserOpenRequestCardType[];
}
export const getUserOpenRequestList = async (
  searchParams: PageSearchParams
) => {
  const params = new URLSearchParams(searchParams);
  const response = await authGet(
    APIS.USER_LIST.endpoint + "?" + params.toString()
  );

  return {
    totalCount: response.data?.totalCount,
    data: response.data?.data,
  };
};

import { PageSearchParams } from "@/types/params";
import APIS from "@/utils/apis";
import { authGet } from "@/utils/axios/axios.common";
import { OpenRequestStatus } from "../photocard";

export interface UserDetailType {
  loginId: string;
  name: string;
  birthDate: string;
  gender: string;
  phone: string;
  createdAt: string;
  withdrawnAt: string;
}
export interface UserCardType extends UserDetailType {
  userId: number;
  isDeleted: boolean;
}
export interface UserListType {
  totalCount: number;
  data: UserCardType[];
}

export const getUserList = async (
  searchParams: PageSearchParams
): Promise<UserListType> => {
  const params = new URLSearchParams(searchParams);
  if (searchParams?.searchType && searchParams.searchKeyword) {
    params.delete("searchType");
    params.delete("searchKeyword");
    params.set(searchParams.searchType, searchParams.searchKeyword);
  }

  const response = await authGet(
    APIS.USER_LIST.endpoint + "?" + params.toString()
  );

  return {
    totalCount: response.data?.totalCount,
    data: response.data?.data,
  };
};

export const getUserDetail = async (
  userId: string
): Promise<UserDetailType> => {
  const params = new URLSearchParams();
  params.set("userId", userId);
  const response = await authGet(
    APIS.USER_DETAIL.endpoint + "?" + params.toString()
  );

  return response.data;
};

export interface UserScanCardType {
  title: string;
  artistName: string[];
  thumbnailImageUrl: string;
  scannedAt: string;
  isDeleted: boolean;
}
export interface UserScanListType {
  totalCount: number;
  data: UserScanCardType[];
}

export const getUserScanList = async (
  userId: string,
  searchParams: PageSearchParams
): Promise<UserScanListType> => {
  const params = new URLSearchParams();
  params.set("userId", userId);
  if (searchParams.page) params.set("page", searchParams.page);
  params.set("pageSize", "10");
  const response = await authGet(
    APIS.USER_SCAN.endpoint + "?" + params.toString()
  );

  return {
    totalCount: response.data?.totalCount,
    data: response.data?.data,
  };
};

export interface UserCreateDigitalCardCardType {
  createdAt: string;
  title: string;
  thumbnailImageUrl: string;
  hasExtra: boolean;
  accessRequestCount: number;
  isDeleted: boolean;
}
export interface UserCreateDigitalCardListType {
  totalCount: number;
  data: UserCreateDigitalCardCardType[];
}

export const getUserCreateDigitalCardList = async (
  userId: string,
  searchParams: PageSearchParams
): Promise<UserCreateDigitalCardListType> => {
  const params = new URLSearchParams();
  params.set("userId", userId);
  if (searchParams.page) params.set("page", searchParams.page);
  params.set("pageSize", "10");
  const response = await authGet(
    APIS.USER_CREATED.endpoint + "?" + params.toString()
  );

  return {
    totalCount: response.data?.totalCount,
    data: response.data?.data,
  };
};

export interface UserOpenRequestCardType {
  requestedAt: string;
  title: string;
  thumbnailImageUrl: string;
  status: OpenRequestStatus;
  isDeleted: boolean;
}
export interface UserOpenRequestListType {
  totalCount: number;
  data: UserOpenRequestCardType[];
}
export const getUserOpenRequestList = async (
  userId: string,
  searchParams: PageSearchParams
): Promise<UserOpenRequestListType> => {
  const params = new URLSearchParams();
  params.set("userId", userId);
  if (searchParams.page) params.set("page", searchParams.page);
  params.set("pageSize", "10");
  const response = await authGet(
    APIS.USER_REQUEST.endpoint + "?" + params.toString()
  );

  return {
    totalCount: response.data?.totalCount,
    data: response.data?.data,
  };
};

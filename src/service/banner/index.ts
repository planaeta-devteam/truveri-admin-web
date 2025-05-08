import APIS from "@/utils/apis";
import { authGet, authPatch, authPost } from "@/utils/axios/axios.common";

interface BannerListType {
  id: number;
  name: string;
  showStartAt: string;
  showEndAt: string;
  bannerImageUrl?: string;
  bannerVideoUrl?: string;
  thumnailImageUrl?: string;
  link: string;
  displayOrder: number;
  isDisplayed: boolean;
}

export interface SettingBannerListType {
  id: number;
  thumbnail?: string;
  bannerTitle: string;
  link: string;
  displayOrder: number;
  isDisplayed: boolean;
}
export const getBannerList = async (): Promise<SettingBannerListType[]> => {
  const response = await authGet(APIS.BANNER_LIST.endpoint);
  const listData: BannerListType[] = response.data;

  const setData: SettingBannerListType[] = listData.map((item) => ({
    id: item.id,
    thumbnail: item.thumnailImageUrl || item.bannerImageUrl,
    bannerTitle: item.name,
    link: item.link,
    displayOrder: item.displayOrder,
    isDisplayed: item.isDisplayed,
  }));

  return setData;
};

export const deleteBanner = async (id: number) => {
  await authPost(APIS.BANNER_DELETE.endpoint, {
    id,
  });
};

export interface ReorderBannerListBodyType {
  id: number;
  displayOrder: number;
}
export const reorderBannerList = async (
  banners: ReorderBannerListBodyType[]
) => {
  await authPatch(APIS.BANNER_REORDER.endpoint, {
    banners,
  });
};

export interface BannerType {
  name: string;
  isPeriodUnlimited: boolean; //무기한
  showStartAt: string;
  showEndAt: string;
  bannerImageUrl?: string;
  bannerVideoUrl?: string;
  thumnailImageUrl?: string;
  link?: string;
  isDisplayed: boolean;
  displayOrder?: number;
}

interface CreateBannerType extends BannerType {
  id: number;
  displayOrder: number;
  isDeleted: boolean;
  createdAt: string;
  updateAt: string;
}

export const createBanner = async (
  body: BannerType
): Promise<CreateBannerType> => {
  const response = await authPost(APIS.BANNER_CREATE.endpoint, body);
  return response.data;
};

export const updateBanner = async (
  id: number,
  body: BannerType
): Promise<CreateBannerType> => {
  const response = await authPatch(APIS.BANNER_UPDATE.endpoint + id, body);
  return response.data;
};

export interface BannerDetailType extends BannerType {
  id: number;
  displayOrder: number;
}

export const getBannerDetail = async (
  id: number
): Promise<BannerDetailType> => {
  const response = await authGet(APIS.BANNER_DETAIL.endpoint + id);
  return response.data;
};

interface UploadFileType {
  url: string;
}
export const uploadBannerFile = async (
  data: FormData
): Promise<UploadFileType> => {
  const response = await authPost(APIS.BANNER_FILE_UPLOAD.endpoint, data, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

  return response.data;
};

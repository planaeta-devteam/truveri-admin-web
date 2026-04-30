import APIS from "@/utils/apis";
import { authGet, authPatch, authPost } from "@/utils/axios/axios.common";
import { uploadFile } from "../common";

export interface LogoItemType {
  id: number;
  logoUrl: string;
  size: string;
  createdAt: string;
  updatedAt: string;
}
export const getLogoDetail = async (): Promise<LogoItemType[]> => {
  const response = await authGet(APIS.LOGO_FILE.endpoint);

  return response.data;
};

export const updateLogo = async (id: number, file: File) => {
  const { url } = await uploadFile(file);
  const response = await authPatch(APIS.LOGO_UPDATE.endpoint(id), {
    logoUrl: url,
  });

  return response.data;
};

export const downLoadLogoByDigitalCard = async (
  id: number,
  size: string,
  embedSize: number
): Promise<{ embeddedUrls: string[] }> => {
  const response = await authPost(
    APIS.EMBEDDED_STICKER.endpoint(id) + `?size=${size}&embedSize=${embedSize}`
  );

  return response.data;
};

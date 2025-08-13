// 공통 api

import APIS from "@/utils/apis";
import { authPost } from "@/utils/axios/axios.common";

export const uploadFile = async (file: File): Promise<{ url: string }> => {
  const data = new FormData();
  data.append("file", file);
  const response = await authPost(APIS.FILE.endpoint, data, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

  return response.data;
};

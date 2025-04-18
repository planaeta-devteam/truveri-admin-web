import { Modal } from "@/app/_components/common/modal";
import axios from "axios";

export interface UserLoginParamsType {
  loginId: string;
  password: string;
}

interface LoginType {
  accessToken: string; // 만료기간 :
  refreshToken: string; // 만료기간 :
}

export const userLogin = async ({
  loginId,
  password,
}: UserLoginParamsType): Promise<LoginType> => {
  const response = await axios({
    url: `${process.env.NEXT_PUBLIC_TRUVERI_ADMIN_SERVER_URL}/v1/user/admin/login`,
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    data: JSON.stringify({
      loginId,
      password,
    }),
  });

  return response.data;
};

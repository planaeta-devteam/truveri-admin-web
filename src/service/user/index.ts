import { Modal } from "@/app/_components/common/modal";
import APIS from "@/utils/apis";
import { authGet } from "@/utils/axios/axios.common";
import axios from "axios";

export interface UserLoginParamsType {
  loginId: string;
  password: string;
}

interface LoginType {
  accessToken: string; // 만료기간 : 1d
  refreshToken: string; // 만료기간 : 31d
}

export const userLogin = async ({
  loginId,
  password,
}: UserLoginParamsType): Promise<LoginType> => {
  const response = await axios({
    url: `${process.env.NEXT_PUBLIC_TRUVERI_ADMIN_SERVER_URL}${APIS.LOGIN.endpoint}`,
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

export const tokenCheck = async () => {
  try {
    await authGet(APIS.TOKEN_CHECK.endpoint);
    console.log("토큰 체크 성공");
  } catch (err) {
    console.log("토큰 체크 에러 ::", err);
  }
};

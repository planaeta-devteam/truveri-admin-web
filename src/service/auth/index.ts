import axios from "axios";
import APIS from "@/utils/apis";
import { authGet } from "@/utils/axios/axios.common";
import { setServerCookie } from "@/utils/serverCookie";
import { ACCESS_MAX_AGE } from "@/constants/auth";
import { parseJwt } from "@/utils/handler";

export interface UserLoginParamsType {
  loginId: string;
  password: string;
}

interface LoginType {
  accessToken: string;
  refreshToken: string;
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

export const getRefreshingToken = async (
  refreshToken?: string
): Promise<string> => {
  const res = await axios.post(
    `${process.env.NEXT_PUBLIC_TRUVERI_ADMIN_SERVER_URL}/v1/user/reissue`,
    {
      refreshToken,
    }
  );

  const newAccessToken = res.data?.accessToken;

  await setServerCookie("accessToken", newAccessToken, ACCESS_MAX_AGE);

  return newAccessToken;
};

export const getUserIdForAccessToken = (accessToken: string) => {
  const userIdParse = parseJwt(accessToken);
  const userId = userIdParse?.userId;
  return userId;
};

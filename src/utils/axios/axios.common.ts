import axios, {
  AxiosError,
  AxiosRequestConfig,
  AxiosRequestHeaders,
  InternalAxiosRequestConfig,
} from "axios";
import {
  deleteServerCookie,
  getServerCookie,
  setServerCookie,
} from "../serverCookie";
import { Modal } from "@/app/_components/common/modal";
import { ACCESS_MAX_AGE } from "@/constants/auth";

declare module "axios" {
  interface InternalAxiosRequestConfig {
    _retry?: boolean;
  }
}

const instance = axios.create({
  baseURL: `${process.env.NEXT_PUBLIC_TRUVERI_ADMIN_SERVER_URL}`,
  withCredentials: true,
});

instance.interceptors.request.use(async (config) => {
  await getServerCookie("accessToken").then((token) => {
    if (!token) {
      return Promise.reject({
        isAxiosError: true,
        config,
        response: {
          status: 401,
          statusText: "Unauthorized",
          data: {
            message: "accessToken 없음",
          },
          headers: {},
          config,
        },
      } as AxiosError);
    }

    config.headers.Authorization = `Bearer ${token}`;
  });

  return config;
});

let isRefreshing = false;
let requestQueue: ((token: string) => void)[] = [];

instance.interceptors.response.use(
  (res) => res,
  async (error: AxiosError<{ message: string; statusCode: number }>) => {
    const originalRequest = error.config as InternalAxiosRequestConfig;

    if (error.response) {
      const statusCode = error.response.status;
      const message = error.response.data?.message;

      // console.error(`[AXIOS ERROR] statusCode: ${statusCode}, msg: ${message}`);

      switch (statusCode) {
        case 401:
          if (originalRequest._retry) {
            return Promise.reject(error);
          }

          originalRequest._retry = true;

          if (isRefreshing) {
            return new Promise((resolve) => {
              requestQueue.push((newToken: string) => {
                if (originalRequest.headers) {
                  (originalRequest.headers as AxiosRequestHeaders)[
                    "Authorization"
                  ] = `Bearer ${newToken}`;
                }
                resolve(instance(originalRequest));
              });
            });
          }

          isRefreshing = true;

          try {
            const auth = await getServerCookie("auth");
            if (!auth) throw Error();

            const refreshToken = JSON.parse(auth)?.refreshToken as string;

            const res = await axios.post(
              `${process.env.NEXT_PUBLIC_TRUVERI_ADMIN_SERVER_URL}/v1/user/reissue`,
              {
                refreshToken,
              }
            );

            const newAccessToken = res.data?.accessToken;

            await setServerCookie(
              "accessToken",
              newAccessToken,
              ACCESS_MAX_AGE
            );

            requestQueue.forEach((cb) => cb(newAccessToken));
            requestQueue = [];
            isRefreshing = false;

            if (originalRequest.headers) {
              (originalRequest.headers as AxiosRequestHeaders)[
                "Authorization"
              ] = `Bearer ${newAccessToken}`;
            }
            console.log("success get access token for refresh token !");
            return instance(originalRequest);
          } catch {
            requestQueue = [];
            isRefreshing = false;
            Modal.alert({
              title: "토큰 만료",
              content: "토큰이 만료되었습니다. 다시 로그인 해주세요.",
              onConfirm: async () => {
                await deleteServerCookie("auth");
                window.location.href = "/";
              },
            });
          }
          break;

        default:
          console.error(`[axios error] ${error.status}`);
          // Toast({
          //   title: `ERROR :: ${error.status}`,
          // });
          break;
      }
    }
    return Promise.reject(error);
  }
);

export const authGet = (url: string, config?: AxiosRequestConfig) =>
  instance.get(url, config);

export const authPost = (
  url: string,
  // eslint-disable-next-line  @typescript-eslint/no-explicit-any
  body?: any,
  config?: AxiosRequestConfig
) => instance.post(url, body, config);

export const authPut = (
  url: string,
  // eslint-disable-next-line  @typescript-eslint/no-explicit-any
  body?: any,
  config?: AxiosRequestConfig
) => instance.put(url, body, config);

export const authPatch = (
  url: string,
  // eslint-disable-next-line  @typescript-eslint/no-explicit-any
  body?: any,
  config?: AxiosRequestConfig
) => instance.patch(url, body, config);

export const authDelete = (
  url: string,
  // eslint-disable-next-line  @typescript-eslint/no-explicit-any
  config?: AxiosRequestConfig
) => instance.delete(url, config);

export default instance;

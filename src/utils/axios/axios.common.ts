import axios, {
  AxiosError,
  AxiosRequestConfig,
  AxiosRequestHeaders,
  InternalAxiosRequestConfig,
} from "axios";
import { getServerCookie, setServerCookie } from "../serverCookie";
import { ACCESS_MAX_AGE } from "@/constants/auth";
import { isTokenValid } from "../handler";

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
let refreshErrorHandled = false;

const isServer = typeof window === "undefined";

instance.interceptors.response.use(
  (res) => res,
  isServer
    ? (err) => {
        return err;
      }
    : async (error: AxiosError<{ message: string; statusCode: number }>) => {
        const originalRequest = error.config as InternalAxiosRequestConfig;

        if (error.response) {
          const statusCode = error.response.status;
          const message = error.response.data?.message;
          const auth = await getServerCookie("auth");
          if (!auth) {
            return Promise.reject({
              isAuthError: true,
              reason: "NO_REFRESH_COOKIE",
              originalError: error,
            });
          }

          // console.error(`[AXIOS ERROR] statusCode: ${statusCode}, msg: ${message}`);
          switch (statusCode) {
            case 401:
              if (originalRequest._retry) {
                return Promise.reject(error);
              }

              originalRequest._retry = true;

              const refreshToken = JSON.parse(auth)?.refreshToken as string;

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
                refreshErrorHandled = false;

                if (originalRequest.headers) {
                  (originalRequest.headers as AxiosRequestHeaders)[
                    "Authorization"
                  ] = `Bearer ${newAccessToken}`;
                }
                console.log("success get access token for refresh token !");
                return instance(originalRequest);
              } catch (error) {
                requestQueue = [];
                isRefreshing = false;

                if (refreshErrorHandled) {
                  return Promise.reject(); // 이후 요청은 에러만 리턴
                }

                refreshErrorHandled = true;

                const errorPayload = {
                  isAuthError: true,
                  reason: isTokenValid(refreshToken)
                    ? "NOT_EXPIRED_REFRESH"
                    : "EXPIRED_REFRESH",
                  originalError: error,
                };

                console.log("--errorPayload ::", errorPayload);

                return Promise.reject(errorPayload); // 클라이언트는 Promise.reject 해야 throwOnError에서 잡힘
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

import { Modal } from "@/app/_components/common";
import { DefaultOptions, QueryClient } from "@tanstack/react-query";
import { deleteServerCookie } from "../serverCookie";

export const STALE_TIME = 60 * 1000;

const getQueryClient = () => {
  return new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: STALE_TIME,
        retry: 1,
        refetchOnWindowFocus: true,
        throwOnError: (error: any) => {
          console.log("throwOnError ::", error);
          if (error?.isAuthError) {
            const reason = error?.reason;
            switch (reason) {
              case "NOT_EXPIRED_REFRESH":
                Modal.alert({
                  title: "중복 로그인",
                  content: `다른곳에서 로그인 하였습니다`,
                  onConfirm: async () => {
                    await deleteServerCookie("auth");
                    window.location.href = "/";
                  },
                });
                break;
              case "EXPIRED_REFRESH":
              case "NO_REFRESH_COOKIE":
                Modal.alert({
                  title: "세션 만료",
                  content: "다시 로그인 해주세요",
                  onConfirm: async () => {
                    await deleteServerCookie("auth");
                    window.location.href = "/";
                  },
                });

              default:
                break;
            }
          }
          return false;
        },
      },
    } as DefaultOptions,
  });
};

export default getQueryClient;

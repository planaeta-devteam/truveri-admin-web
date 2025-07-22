"use client";

import { redirect, useSearchParams } from "next/navigation";
import { useEffect } from "react";
import { Modal } from "../../common";
import { deleteServerCookie } from "@/utils/serverCookie";

const CheckError = () => {
  const searchParams = useSearchParams();
  const reason = searchParams.get("err");

  useEffect(() => {
    if (!reason) return;

    switch (reason) {
      case "NOT_EXPIRED_REFRESH":
        Modal.alert({
          title: "중복 로그인",
          content: `다른곳에서 로그인 하였습니다`,
          onConfirm: async () => {
            await deleteServerCookie("auth");
            window.location.replace("/");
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
            window.location.replace("/");
          },
        });

      default:
        break;
    }
  }, [reason]);
  return <></>;
};

export default CheckError;

"use client";

import { LoadingSpinner } from "@icons/index";
import S from "./styles.module.scss";
import useLoadingStore from "@/store/useLoadingStore";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { lockBodyScroll, unlockBodyScroll } from "@/utils/handler";

const LoadingPage = () => {
  const pathname = usePathname();
  const isLoading = useLoadingStore((state) => state.isLoading);
  const setIsLoading = useLoadingStore((state) => state.setIsLoading);

  useEffect(() => {
    setIsLoading(false);
  }, [pathname]);

  useEffect(() => {
    if (isLoading) lockBodyScroll();
    else unlockBodyScroll();

    return () => {
      unlockBodyScroll(); // 컴포넌트 unmount 시에도 해제
    };
  }, [isLoading]);

  return (
    isLoading && (
      <div className={S.dimm}>
        <LoadingSpinner />
      </div>
    )
  );
};

export default LoadingPage;

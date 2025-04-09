import { useEffect } from "react";

const useRouteAwareModal = (onClose: () => void, enabled: boolean = true) => {
  useEffect(() => {
    if (!enabled) return;

    // 모달이 열릴 때 브라우저 히스토리에 새 기록 추가
    // window.history.pushState({ modal: true }, "");

    const handlePopState = (e: PopStateEvent) => {
      console.log("여기 ???");
      onClose();
    };

    window.addEventListener("popstate", handlePopState);

    return () => {
      window.removeEventListener("popstate", handlePopState);
      // 모달 닫힐 때 강제로 앞으로 되돌려서 페이지 이동 막기 (선택)
      // if (window.history.state?.modal) {
      //   window.history.forward();
      // }
    };
  }, [onClose, enabled]);
};

export default useRouteAwareModal;

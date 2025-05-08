import useLoadingStore from "@/store/useLoadingStore";
import { useEffect } from "react";

const useDataPageLoading = (isLoading: boolean) => {
  const setIsLoading = useLoadingStore((state) => state.setIsLoading);

  useEffect(() => {
    setIsLoading(isLoading);
  }, [isLoading]);

  return;
};

export default useDataPageLoading;

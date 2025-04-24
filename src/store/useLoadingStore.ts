import { create } from "zustand";

interface State {
  isLoading: boolean;
}

interface Action {
  setIsLoading: (loading: boolean) => void;
}

const useLoadingStore = create<State & Action>((set, get) => ({
  isLoading: false,
  setIsLoading: (loading) => set({ isLoading: loading }),
}));

export default useLoadingStore;

import { SHARE_CHECK_DEFAULT_VALUE } from "@/constants/digitalcard";
import { ShareType, getIntrodutionCheckStatus } from "@/service/photocard";
import { create } from "zustand";

export type CheckStatusFormType = {
  [key in keyof typeof SHARE_CHECK_DEFAULT_VALUE]: boolean;
};
type ShareSelectKey = keyof typeof SHARE_CHECK_DEFAULT_VALUE;

type ShareSelectType = {
  [key in ShareSelectKey]: boolean;
};

interface State {
  isSticker: number | undefined;
  isPreview:
    | {
        type: ShareType;
        title: string;
        previewUrl: string;
        sharedUrl?: string;
      }
    | undefined;
  shareType: ShareType | undefined;
  checkedStatus: ShareSelectType;
}

interface Action {
  resetChecked: () => void;
  setPrevChecked: (data?: CheckStatusFormType) => void;
  setShareType: (shareData?: {
    shareType: ShareType;
    digitalCardId: number;
  }) => void;
  setSticker: (id?: number) => void;
  handleChecked: (key: ShareSelectKey) => void;
  handlePreview: (data?: State["isPreview"]) => void;
  modalClose: () => void;
}

const useShareSelectStore = create<State & Action>((set, get) => ({
  isSticker: undefined,
  isPreview: undefined,
  shareType: undefined,
  checkedStatus: SHARE_CHECK_DEFAULT_VALUE,

  resetChecked: () => {
    set({ shareType: undefined, checkedStatus: SHARE_CHECK_DEFAULT_VALUE });
  },
  setPrevChecked: (data) =>
    set({ checkedStatus: data || SHARE_CHECK_DEFAULT_VALUE }),
  setShareType: async (shareData) => {
    if (shareData) {
      // if (!shareData.shareType) return;
      if (shareData.shareType !== "STATEMENT") return;
      const data = await getIntrodutionCheckStatus(
        shareData.digitalCardId,
        shareData.shareType
      );
      set({ shareType: shareData.shareType, checkedStatus: data });
    } else {
      set({ shareType: undefined, checkedStatus: SHARE_CHECK_DEFAULT_VALUE });
    }
  },
  setSticker: (id) => {
    set({ isSticker: id || undefined });
  },
  handleChecked: (key) => {
    const isShare = get().shareType;
    if (!isShare) return;

    set((prev) => ({
      checkedStatus: {
        ...prev.checkedStatus,
        [key]: !prev.checkedStatus[key],
      },
    }));
  },
  updateChecked: () => {
    const checked = get().checkedStatus;
  },
  handlePreview: (data) => {
    set({
      isPreview: data,
    });
  },
  modalClose: () => set({ isSticker: undefined, isPreview: undefined }),
}));

export default useShareSelectStore;

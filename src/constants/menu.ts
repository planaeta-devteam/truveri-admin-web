interface SUB_MENU {
  id: string;
  title: string;
  path: string;
}

interface MENU_ITEM {
  id: string;
  title: string;
  path: string;
}

export const MENU_LIST: MENU_ITEM[] = [
  {
    id: "digital_card",
    title: "디지털카드 현황",
    path: "/digitalcard",
  },
  {
    id: "scan",
    title: "스캔내역",
    path: "/scan",
  },
  { id: "artist", title: "아티스트관리", path: "/artist" },
  {
    id: "banner",
    title: "배너관리",
    path: "/banner",
  },
  {
    id: "user",
    title: "회원관리",
    path: "/user",
  },
];

export enum USER_DETAIL_TAB {
  SCAN = "스캔 내역",
  CREATED_CARDS = "카드 생성 내역",
  REQUEST_INFORMATION = "정보 열람 요청 내역",
}

export enum DIGITALCARD_DETAIL_TAB {
  ADDED = "카드 추가 정보",
  HISTORY = "수정 히스토리",
  REQUEST = "정보 열람 요청 현황",
}

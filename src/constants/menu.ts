interface SUB_MENU {
  id: string;
  title: string;
  path: string;
}

type role = "super" | "admin";
interface MENU_ITEM {
  id: string;
  title: string;
  path: string;
  level: role[];
}

export const MENU_LIST: MENU_ITEM[] = [
  {
    id: "digital_card",
    title: "디지털카드 관리",
    path: "/digitalcard",
    level: ["admin"],
  },
  {
    id: "scan",
    title: "Vmark 관리",
    path: "/scan",
    level: ["admin"],
  },
  { id: "artist", title: "아티스트 관리", path: "/artist", level: ["admin"] },
  {
    id: "user",
    title: "회원 관리",
    path: "/user",
    level: [],
  },
  {
    id: "banner",
    title: "배너 관리",
    path: "/banner",
    level: [],
  },
  {
    id: "sticker",
    title: "스티커 관리",
    path: "/sticker",
    level: [],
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
  // FOLDER = "문서함",
}

import { DigitalcardFilterType } from "@/types/filter";

export const DIGITALCARD_SEARCH_TYPE_FILTER = [
  {
    id: "title",
    name: "디지털카드명",
  },
  { id: "loginId", name: "생성회원" },
];

export const DIGITALCARD_FILTER_DEFAULT_VALUE: DigitalcardFilterType = {
  searchType: DIGITALCARD_SEARCH_TYPE_FILTER[0],
  searchKeyword: "",
  startDate: null,
  endDate: null,
};

export const DIGITALCARD_DETAIL_TAB = [
  {
    id: "added",
    name: "카드 추가 정보",
  },
  {
    id: "history",
    name: "수정 히스토리",
  },
  {
    id: "request",
    name: "정보 열람 요청 현황",
  },
];

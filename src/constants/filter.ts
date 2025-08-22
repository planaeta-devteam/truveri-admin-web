import {
  ArtistFilterType,
  DigitalcardFilterType,
  ScanFilterType,
  UserFilterType,
} from "@/types/filter";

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

export const SCAN_FILTER_DEFAULT_VALUE: ScanFilterType = {
  title: "",
  startDate: null,
  endDate: null,
};

export const ARTIST_FILTER_DEFAULT_VALUE: ArtistFilterType = {
  artistName: "",
};

export const USER_SEARCH_TYPE_FILTER = [
  {
    id: "userId",
    name: "회원 아이디",
  },
  {
    id: "name",
    name: "실명",
  },
  {
    id: "phone",
    name: "휴대폰번호",
  },
];

export const USER_GENDER = [
  { value: "ALL", name: "전체" },
  { value: "FEMALE", name: "여자" },
  { value: "MALE", name: "남자" },
];

export const USER_FILTER_DEFAULT_VALUE: UserFilterType = {
  searchType: USER_SEARCH_TYPE_FILTER[0],
  searchKeyword: "",
  gender: USER_GENDER[0].value,
  startDate: null,
  endDate: null,
};

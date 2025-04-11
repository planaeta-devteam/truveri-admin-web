export const DIGITALCARD_SEARCH_TYPE_FILTER = [
  { id: 1, type: "디지털카드명" },
  { id: 2, type: "생성회원" },
];

export const DIGITALCARD_FILTER_DEFAULT_VALUE = {
  type: DIGITALCARD_SEARCH_TYPE_FILTER[0],
  search: "",
  startDate: null,
  endDate: null,
};

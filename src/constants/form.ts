export const BANNER_VISIBLE = [
  { value: "true", name: "노출" },
  { value: "false", name: "숨김" },
];

export const BANNER_PERIOD = [
  { value: "false", name: "무기한" },
  { value: "true", name: "기간지정" },
];

export const BANNER_LINK = [
  { value: "false", name: "링크없음" },
  { value: "true", name: "링크적용" },
];

export const BANNER_FORM_DEFAULT_VALUE = {
  visible: true,
  period: false,
  startDate: undefined,
  endDate: undefined,
  bannerTitle: "",
  file: undefined,
  hasLink: false,
  link: "",
};

export const BANNER_VISIBLE = [
  { value: "true", name: "노출" },
  { value: "false", name: "숨김" },
];

export const BANNER_PERIOD = [
  { value: "true", name: "무기한" },
  { value: "false", name: "기간지정" },
];

export const BANNER_LINK = [
  { value: "false", name: "링크없음" },
  { value: "true", name: "링크적용" },
];

export const BANNER_FORM_DEFAULT_VALUE = {
  isDisplayed: true,
  isPeriodUnlimited: true,
  startDate: null,
  endDate: null,
  name: "",
  file: null,
  hasLink: false,
  link: "",
};

export const ACCEPTED_IMAGE_TYPES = ["jpg", "jpeg", "png", "webp"];

// 이미지 확장자 (파일명 기반)
export const IMAGE_EXTENSION_REGEX = /\.(jpg|jpeg|png|webp)$/i;

// 이미지 MIME 타입 (File.type 기반)
export const IMAGE_MIME_TYPE_REGEX = /^image\/(jpg|jpeg|png|webp)$/i;

// 비디오 확장자 (파일명 기반)
export const VIDEO_EXTENSION_REGEX = /\.(mp4|webm|mov|avi|mkv)$/i;

// 비디오 MIME 타입 (File.type 기반)
export const VIDEO_MIME_TYPE_REGEX = /^video\//;

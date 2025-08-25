const REGEX = {
  ONLY_EN: /^[A-Za-z0-9\s\p{P}\p{S}]*$/u,
  ONLY_CJK: /^[\u4E00-\u9FFF]*$/u,
};

export default REGEX;

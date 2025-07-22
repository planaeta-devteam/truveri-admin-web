export const ACCESS_MAX_AGE = // 만료기간 : prod = 60m / dev = 1d
  process.env.NEXT_PUBLIC_TRUVERI_ADMIN_ENV === "prod" ? 60 * 60 : 60 * 10;
// process.env.NEXT_PUBLIC_TRUVERI_ADMIN_ENV === "prod" ? 60 * 60 : 60 * 60 * 24;
export const REFRESH_MAX_AGE = // 만료기간 : prod = 14d / dev = 31d
  process.env.NEXT_PUBLIC_TRUVERI_ADMIN_ENV === "prod"
    ? 60 * 60 * 24 * 14
    : 60 * 60;
// : 60 * 60 * 24 * 31;

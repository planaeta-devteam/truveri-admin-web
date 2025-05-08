export type ApiConfig = {
  endpoint: string;
  queryKey?: string;
};

const QUERY_KEYS = {
  BANNER_LIST: "bannerList",
  BANNER_DETAIL: "bannerDetail",
  DIGITALCARD_LIST: "digitalcardList",
};

const DIGITALCARD_APIS = {
  DIGITALCARD_LIST: {
    endpoint: "/v1/admin-digital-card/admin/digital-card",
    queryKey: QUERY_KEYS.DIGITALCARD_LIST,
  },
} as const;

const BANNER_APIS = {
  BANNER_LIST: {
    endpoint: "/v1/user/admin/banner-list",
    queryKey: QUERY_KEYS.BANNER_LIST,
  },
  BANNER_DELETE: {
    endpoint: "/v1/user/admin/delete-banner",
  },
  BANNER_REORDER: {
    endpoint: "/v1/user/admin/reorder",
  },
  BANNER_CREATE: {
    endpoint: "/v1/user/admin/create-banner",
  },
  BANNER_DETAIL: {
    endpoint: "/v1/user/admin/get-banner-detail/",
    queryKey: QUERY_KEYS.BANNER_DETAIL,
  },
  BANNER_UPDATE: {
    endpoint: "/v1/user/admin/update-banner/",
  },
  BANNER_FILE_UPLOAD: {
    endpoint: "/v1/user/upload/banner-media",
  },
} as const;

const APIS: Record<string, ApiConfig> = {
  LOGIN: {
    endpoint: "/v1/user/admin/login",
  },
  TOKEN_CHECK: {
    endpoint: "/v1/user/access-token",
  },
  ...DIGITALCARD_APIS,
  ...BANNER_APIS,
} as const;

export default APIS;

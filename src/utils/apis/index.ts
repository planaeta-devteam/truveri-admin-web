export type ApiConfig = {
  endpoint: string | ((params: Record<string, string | number>) => string);
  queryKey?: string;
};

const QUERY_KEYS = {
  BANNER_LIST: "bannerList",
  BANNER_DETAIL: "bannerDetail",
  DIGITALCARD_LIST: "digitalcardList",
  DIGITALCARD_DETAIL: "digitalcardDetail",
  DIGITALCARD_DETAIL_ALL: "digitalcardDetailAll",
  DIGITALCARD_EXTRA: "digitalcardExtra",
  DIGITALCARD_HISTORY: "digitalcardHistory",
  DIGITALCARD_REQUESTS: "digitalcardRequests",
  USER_LIST: "userList",
  USER_DETAIL: "userDetail",
  USER_SCAN: "userScan",
  USER_CREATED: "userCreated",
  USER_REQUEST: "userRequest",
  SCAN_LIST: "scanList",
  ARTIST_LIST: "artistList",
  ARTIST_DETAIL: "artistDetail",
  ARTIST_SEARCH: "artistSearch",
  LOGO_FILE: "logo",
  EMBEDDED_FILES: "embedded",
};

const DIGITALCARD_APIS = {
  DIGITALCARD_LIST: {
    endpoint: "/v1/admin-digital-card/admin/digital-card",
    queryKey: QUERY_KEYS.DIGITALCARD_LIST,
  },
  DIGITALCARD_DETAIL: {
    endpoint: (id: number) => `/v1/admin-digital-card/card/${id}`,
    queryKey: QUERY_KEYS.DIGITALCARD_DETAIL,
  },
  DIGITALCARD_DETAIL_ALL: {
    endpoint: (id: number) => `/v1/admin/digital-card-all?digitalCardId=${id}`,
    queryKey: QUERY_KEYS.DIGITALCARD_DETAIL_ALL,
  },
  DIGITALCARD_EXTRA: {
    endpoint: "/v1/admin/digital-card-extra",
    queryKey: QUERY_KEYS.DIGITALCARD_EXTRA,
  },
  DIGITALCARD_HISTORY: {
    endpoint: (id: number) => `/v1/admin-digital-card/history2/${id}`,
    queryKey: QUERY_KEYS.DIGITALCARD_HISTORY,
  },
  DIGITALCARD_REQUESTS: {
    endpoint: (id: number) => `/v1/admin-digital-card/requests/${id}`,
    queryKey: QUERY_KEYS.DIGITALCARD_REQUESTS,
  },
  DIGITALCARD_CREATE: {
    endpoint: "/v1/digital-card/foxtrot/create",
  },
  DIGITALCARD_ECHO: {
    endpoint: "/alpha-to-echo/echo",
  },
  DIGITALCARD_FOXTROT: {
    endpoint: "/foxtrot",
  },
  DIGITALCARD_UPDATE: {
    endpoint: (id: number) => `/v1/update-digital-card/UpdateFullProcess/${id}`,
  },
  DIGITALCARD_DELETE: {
    endpoint: (id: number) => `/v1/folder/${id}/delete-card`,
  },
  INTRODUTION_CHECK_STATUS: {
    endpoint: (id: number) => `/v1/digital-card/${id}/data-check-status`,
  },
  INTRODUTION_CHECK_STATUS_UPDATE: {
    endpoint: (id: number) => `/v1/digital-card/${id}/checked-update`,
  },
  INTRODUTION_EMBEDDING: {
    endpoint: (id: number) => `/v1/html-to-pdf/${id}/embed-pdf`,
  },
  LABEL_EMBEDDING: {
    endpoint: (id: number) => `/v1/html-to-pdf/${id}/embed-label-from-web`,
  },
  EMBEDDED_FILES: {
    endpoint: (id: number) => `/v1/share/${id}/embeddings`,
    queryKey: QUERY_KEYS.EMBEDDED_FILES,
  },
  EMBEDDED_STICKER: {
    endpoint: (id: number) => `/v1/logo/${id}/embed`,
  },
} as const;

const SCAN_APIS = {
  SCAN_LIST: {
    endpoint: "/v1/admin",
    queryKey: QUERY_KEYS.SCAN_LIST,
  },
};

const ARTIST_APIS = {
  ARTIST_LIST: {
    endpoint: "/v1/artist",
    queryKey: QUERY_KEYS.ARTIST_LIST,
  },
  ARTIST_CREATE: {
    endpoint: "/v1/artist",
  },
  ARTIST_DETAIL: {
    endpoint: (id: number) => `/v1/artist/${id}`,
    queryKey: QUERY_KEYS.ARTIST_DETAIL,
  },
  ARTIST_UPDATE: {
    endpoint: (id: number) => `/v1/artist/${id}`,
  },
  ARTIST_DELETE: {
    endpoint: (id: number) => `/v1/artist/${id}`,
  },
  ARTIST_SEARCH: {
    endpoint: "/v1/artist/search",
    queryKey: QUERY_KEYS.ARTIST_SEARCH,
  },
};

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

const USER_APIS = {
  USER_LIST: {
    endpoint: "/v1/admin/user-list",
    queryKey: QUERY_KEYS.USER_LIST,
  },
  USER_DETAIL: {
    endpoint: "/v1/admin/user-detail-list",
    queryKey: QUERY_KEYS.USER_DETAIL,
  },
  USER_SCAN: {
    endpoint: "/v1/admin/scan-history",
    queryKey: QUERY_KEYS.USER_SCAN,
  },
  USER_CREATED: {
    endpoint: "/v1/admin/user-card-history",
    queryKey: QUERY_KEYS.USER_CREATED,
  },
  USER_REQUEST: {
    endpoint: "/v1/admin/user-access-request",
    queryKey: QUERY_KEYS.USER_REQUEST,
  },
} as const;

const LOGO_APIS = {
  LOGO_FILE: {
    endpoint: "/v1/logo",
    queryKey: QUERY_KEYS.LOGO_FILE,
  },
  LOGO_UPDATE: {
    endpoint: (id: number) => `/v1/logo/${id}`,
  },
};

const APIS = {
  LOGIN: {
    endpoint: "/v1/user/admin/login",
  },
  TOKEN_CHECK: {
    endpoint: "/v1/user/access-token",
  },
  FILE: {
    endpoint: "/v1/uploads/file",
  },
  ...DIGITALCARD_APIS,
  ...BANNER_APIS,
  ...USER_APIS,
  ...SCAN_APIS,
  ...ARTIST_APIS,
  ...LOGO_APIS,
} as const;

export default APIS;

enum DIGITALCARD_LABEL {
  loginId = "생성자",
  createdAt = "생성일시",
  thumbnailImageUrl = "작품 대표이미지",
  title = "작품명",
  titleEn = "작품명(영문)",
  titleEtc = "작품명(한문)",
  artistName = "작가명",
  artistNameEn = "작가명(영문)",
  artistNameEtc = "작가명(한문)",
  birthAndDeath = "생몰연도",
  nationality = "국적",
  size = "작품크기",
  meterial = "재료",
  productionYear = "제작연도",
  contact = "Contact",
  workProof = "작품보증서",
  artistProof = "작가확인서",
  workIndex = "작품인보이스",
  additional = "추가 이미지/영상",
  artistResume = "작가 약력",
  eCatalog = "E-도록",
  price = "작품 가격",
  provenance = "작품 프로비넌스",
}

export const DIGITALCARD_INFO: Record<string, string> = {
  loginId: DIGITALCARD_LABEL.loginId,
  createdAt: DIGITALCARD_LABEL.createdAt,
  thumbnailImageUrl: DIGITALCARD_LABEL.thumbnailImageUrl,
  title: DIGITALCARD_LABEL.title,
  artistName: DIGITALCARD_LABEL.artistName,
  material: DIGITALCARD_LABEL.meterial,
  size: DIGITALCARD_LABEL.size,
};

export const DIGITALCARD_EXTRA: Record<string, string> = {
  workProofFileUrl: DIGITALCARD_LABEL.workProof,
  workIndexImageUrl: DIGITALCARD_LABEL.workIndex,
  additionalMediaUrls: DIGITALCARD_LABEL.additional,
  price: DIGITALCARD_LABEL.price,
  artistProofFileUrl: DIGITALCARD_LABEL.artistProof,
  artistResumeUrl: DIGITALCARD_LABEL.artistResume,
  eCatalogUrl: DIGITALCARD_LABEL.eCatalog,
  contact: DIGITALCARD_LABEL.contact,
  provenance: DIGITALCARD_LABEL.provenance,
};

export const DIGITALCARD_HISTORY_FIELD: Record<string, string> = {
  title: DIGITALCARD_LABEL.title,
  titleEn: DIGITALCARD_LABEL.titleEn,
  titleEtc: DIGITALCARD_LABEL.titleEtc,
  thumbnailImage: DIGITALCARD_LABEL.thumbnailImageUrl,
  price: DIGITALCARD_LABEL.price,
  workIndexImageUrl: DIGITALCARD_LABEL.workIndex,
  provenance: DIGITALCARD_LABEL.provenance,
};

export const DIGITALCARD_OPEN_REQUEST: Record<string, string> = {
  workProofRequested: DIGITALCARD_LABEL.workProof,
  artistProofRequested: DIGITALCARD_LABEL.artistProof,
  workIndexImageRequested: DIGITALCARD_LABEL.workIndex,
  provenanceRequested: DIGITALCARD_LABEL.provenance,
};

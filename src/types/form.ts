import { ECHO_NAME } from "@/constants/digitalcard";
import { GetSearchArtistType } from "@/service/artist";

export type BannerFormType = {
  isDisplayed: boolean;
  isPeriodUnlimited: boolean;
  startDate: Date | null;
  endDate: Date | null;
  name: string;
  file: File | string | null;
  thumbnail?: string;
  hasLink: boolean;
  link: string;
};

export interface HasWatchInputProps<T = string> {
  field: {
    value: T;
    onChange: (value: T) => void;
    onBlur?: () => void;
    name: string;
    ref?: React.Ref<any>;
  };
  type?: "start" | "end";
  error?: string;
  readOnly?: boolean;
  customClass?: string;
}

export type ArtSizeType = {
  sizeWidth: string;
  sizeHeight: string;
  sizeDepth: string;
  sizeEtc: string;
};
export type UploadedFileType = {
  url: string;
  name: string;
};
export type PriceType = "KRW" | "USD";

export type DigitalCardFormType = {
  title: string;
  titleEn: string;
  titleEtc: string;
  artistYn: boolean;
  artistList: GetSearchArtistType[];
  artType: keyof typeof ECHO_NAME | null;
  sizeType: "WH" | "WHD" | "ETC";
  size: ArtSizeType;
  material: string;
  productionYear: string;
  originalImageUrl: string;
  thumbnailImageFile: UploadedFileType | null;
  additionalMediaList: UploadedFileType[];
  artWorkVideo: string[];
  artistCertificateImageList: UploadedFileType[];
  workProofFileList: UploadedFileType[];
  workIndexImageFile: UploadedFileType | null;
  uploading: {
    thumbnail: boolean;
    additional: boolean;
    artistCertificateFile: boolean;
    workProofFile: boolean;
    workIndexImageFile: boolean;
    remarkImageFile: boolean;
  };
  remarkText: string;
  remarkImageFile: UploadedFileType[];
  noteText: string;
  // contactType: string;
  // contactValue: { id: string; name: string } | null; // @ 뒤에
  // price: {
  //   type: PriceType;
  //   price: number | null;
  // };
  // eCatalogFile: UploadedFileType | null;
  // provenance: { year: string; content: string }[];
};

export type ArtistFormType = {
  name: string;
  nameEn: string;
  nameEtc: string;
  birthDate: string;
  deathDate: string | null;
  nationality: { id: string; name: string };
  // email: string;
  // snsAdress: string;
  artistPhoto: File | string | null;
  youtubeUrl: { year: string; title: string; link: string }[];
  education: { startYear: string; endYear: string; title: string }[];
  careerSummary: { startYear: string; endYear: string; title: string }[];
  awards: { year: string; title: string }[];
  collection: string;
  literature: { year: string; title: string; link: string }[];
  soloExhibitions: { year: string; title: string }[];
  selectedExhibitions: { year: string; title: string }[];
  biennials: { year: string; title: string }[];
};

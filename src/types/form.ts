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

export type ArtistDetailType = {
  name: string;
  nameEn: string;
  nameEtc: string;
  birthDate: Date | null;
  deathDate: Date | null;
  nationaliry: string;
};

export type DigitalCardFormType = {
  title: string;
  titleEn: string;
  titleEtc: string;
  artistList: ArtistDetailType[];
  sizeWidth: number;
  sizeHeight: number;
  material: string;
  productionYear: string;
  thumbnailImageFile: File | null;
  workProofFile: File | null;
  artistProofFile: File | null;
  workIndexImageFile: File | null;
  additionalMediaList: File[];
  artistResumeFile: File | null;
  eCatalogFile: File | null;
  price: number;
  provenance: string;
  contactType: string;
  contactValue: string;
};

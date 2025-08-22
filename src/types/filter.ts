export type DigitalcardFilterType = {
  searchType: {
    id: string;
    name: string;
  };
  searchKeyword: string;
  startDate: Date | null;
  endDate: Date | null;
};

export type UserFilterType = {
  searchType: {
    id: string;
    name: string;
  };
  searchKeyword: string;
  gender: string;
  startDate: Date | null;
  endDate: Date | null;
};

export type ScanFilterType = {
  title: string;
  startDate: Date | null;
  endDate: Date | null;
};

export type ArtistFilterType = {
  artistName: string;
};

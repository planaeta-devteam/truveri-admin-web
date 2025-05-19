export type DigitalcardFilterType = {
  searchType: {
    id: string;
    name: string;
  };
  searchKeyword: string;
  startDate: Date | null;
  endDate: Date | null;
};

import APIS from "@/utils/apis";
import {
  authDelete,
  authGet,
  authPost,
  authPut,
} from "@/utils/axios/axios.common";

export interface ArtistItemType {
  id: number;
  createdAt: string;
  updatedAt: string;
  isDeleted: boolean;
  name: string;
  nameEn: string | null;
  nameEtc: string | null;
  artistPhoto: string | null;
  birthDate: string;
  deathDate: string;
  nationality: string;
  email: string | null;
  snsAdress: string | null;
  youtubeUrl: string | null;
  education: string | null;
  careerSummary: string | null;
  awards: string | null;
  collection: string | null;
  literature: string | null;
  soloExhibitions: string | null;
  selectedExhibitions: string | null;
  biennials: string | null;
  deletable: boolean;
}
// export interface ArtistListType {
//   totalCount: number;
//   data: ArtistItemType[];
// }
export const getArtistList = async (): Promise<ArtistItemType[]> => {
  const response = await authGet(APIS.ARTIST_LIST.endpoint);
  return response.data;
};

export interface CreateArtistParamsType {
  name: string;
  nameEn?: string | null;
  nameEtc?: string | null;
  birthDate: string;
  deathDate: string;
  nationality: string;
  // email?: string | null;
  // snsAdress?: string | null;
  artistPhoto?: string | null;
  youtubeUrl?: string | null;
  education?: string | null;
  careerSummary?: string | null;
  awards?: string | null;
  collection?: string | null;
  literature?: string | null;
  soloExhibitions?: string | null;
  selectedExhibitions?: string | null;
  biennials?: string | null;
}
export const createArtist = async (
  data: CreateArtistParamsType
): Promise<ArtistItemType> => {
  const response = await authPost(APIS.ARTIST_CREATE.endpoint, data);

  return response.data;
};

export const getArtistDetail = async (id: number): Promise<ArtistItemType> => {
  const response = await authGet(APIS.ARTIST_DETAIL.endpoint(id));

  return response.data;
};

export interface GetSearchArtistType {
  id: number;
  name: string;
  nationality: string;
  birthDate: string;
  deathDate: string;
}
export const getSearchArtist = async (
  name: string
): Promise<GetSearchArtistType[]> => {
  const query = new URLSearchParams();
  query.set("keyword", name);
  const response = await authGet(APIS.ARTIST_SEARCH.endpoint + "?" + query);

  return response.data;
};

export const uploadFile = async (file: File): Promise<{ url: string }> => {
  const data = new FormData();
  data.append("file", file);
  const response = await authPost(APIS.FILE.endpoint, data, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

  return response.data;
};

export const updateArtist = async (
  id: number,
  data: CreateArtistParamsType
) => {
  const response = await authPut(APIS.ARTIST_UPDATE.endpoint(id), data);
  return response.data;
};

export const deleteArtist = async (id: number) => {
  await authDelete(APIS.ARTIST_DELETE.endpoint(id));
};

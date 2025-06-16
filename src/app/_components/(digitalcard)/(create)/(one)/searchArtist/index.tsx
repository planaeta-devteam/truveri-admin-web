import { ConfirmIcon, LoadingSpinner, SearchIcon } from "@icons/index";
import S from "./styles.module.scss";
import { useRef, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import APIS from "@/utils/apis";
import { GetSearchArtistType, getSearchArtist } from "@/service/artist";
import AddArtist from "../addArtist";
import { debounce } from "@/utils/handler";
import { Controller, useFormContext } from "react-hook-form";

interface Props {
  selectedIds: number[];
  onSelected: (selected: GetSearchArtistType) => void;
}
const SearchArtist = ({ selectedIds, onSelected }: Props) => {
  const { control, register } = useFormContext();
  const ref = useRef<HTMLInputElement | null>(null);
  const [searchName, setSearchName] = useState("");

  const { data: artistList, isLoading } = useQuery({
    queryKey: [APIS.ARTIST_SEARCH.queryKey, searchName],
    queryFn: () => getSearchArtist(searchName),
  });

  const handleSelected = (artist: GetSearchArtistType) => {
    if (ref.current) {
      ref.current.value = "";
      setSearchName("");
    }
    onSelected(artist);
  };

  const debouncedSearch = useRef(
    debounce((value: string) => {
      setSearchName(value);
    }, 700)
  ).current;

  return (
    <div className={S["container"]}>
      <div className={S["wrap"]}>
        <label className={S["searchBar"]}>
          <Controller
            name="artistList"
            control={control}
            render={() => {
              return (
                <input
                  ref={(el) => {
                    ref.current = el;
                    register("artistList").ref(el); // react-hook-form 등록도 잊지 말기
                  }}
                  type="text"
                  placeholder="작가명을 검색해 주세요."
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                    }
                  }}
                  onChange={(e) => {
                    const value = e.target.value;
                    debouncedSearch(value);
                  }}
                />
              );
            }}
          />
          <SearchIcon />
        </label>
      </div>
      {artistList?.length ? (
        <>
          <div className={S["divider"]} />
          <ul className={S["artistList"]}>
            {artistList?.map((artist) => {
              const isSelected = selectedIds.includes(artist.id);
              return (
                <li key={artist.id} className={S["artistCard"]}>
                  <div className={S["detail"]}>
                    <p className={S["name"]}>{artist.name}</p>
                    <p className={S["info"]}>
                      <span>
                        {artist.birthDate} ~ {artist.deathDate}
                      </span>
                      |<span>{artist.nationality}</span>
                    </p>
                  </div>
                  {isSelected ? (
                    <div>
                      <ConfirmIcon />
                    </div>
                  ) : (
                    <button
                      onClick={(e) => {
                        e.preventDefault();
                        handleSelected(artist);
                      }}
                    >
                      추가
                    </button>
                  )}
                </li>
              );
            })}
          </ul>
        </>
      ) : isLoading ? (
        <div className={S["loading"]}>
          <LoadingSpinner />
        </div>
      ) : (
        <>
          {searchName && (
            <div className={S["noData"]}>
              <p className={S["noData-title"]}>검색 하신 작가가 없습니다.</p>
              <p className={S["noData-desc"]}>New Artist를 생성해주세요.</p>
            </div>
          )}
          <AddArtist onAdd={handleSelected} />
        </>
      )}
    </div>
  );
};

export default SearchArtist;

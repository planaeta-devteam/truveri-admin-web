import { useController, useFormContext } from "react-hook-form";
import S from "./styles.module.scss";
import { DigitalCardFormType } from "@/types/form";
import { Modal } from "@/app/_components/common";
import { DeleteIcon } from "@icons/index";
import SearchArtist from "./searchArtist";
import { GetSearchArtistType } from "@/service/artist";
import CheckBox from "@/app/_components/common/checkBox";

const AddArtist = () => {
  const { control, clearErrors, trigger, getValues } =
    useFormContext<DigitalCardFormType>();

  const {
    field: { value: artistYn, onChange: setArtistYn },
  } = useController({
    name: "artistYn",
    control,
  });

  const {
    field: { value: artistList, onChange: setArtistList },
    fieldState: { error },
  } = useController({
    name: "artistList",
    control,
    rules: {
      validate: (value: GetSearchArtistType[]) => {
        const yn = getValues("artistYn");
        if (yn) return true;
        if (!value.length) return "작가는 1명 이상 필수입니다";
        return true;
      },
    },
  });

  return (
    <>
      <div className={S["artist-yn"]}>
        <CheckBox
          label={"작가미상"}
          checked={!!artistYn}
          onChange={(e) => {
            setArtistYn(e.target.checked);
            setArtistList([]);
          }}
        />
      </div>
      <div className={S["artist"]}>
        <div
          className={`${S["artist-list"]} ${error?.message ? S["error"] : ""}`}
        >
          {!!artistList.length ? (
            artistList.map(({ name, birthDate, deathDate }, index) => (
              <div key={`${name}-${index}`} className={S["artist-item"]}>
                <p>
                  <span className={S["name"]}>{name}</span>
                  <span className={S["birth"]}>
                    B.{birthDate} ~ {deathDate}
                  </span>
                </p>
                <button
                  type="button"
                  onClick={(e) => {
                    e.preventDefault();
                    Modal.confirm({
                      title: "작가 삭제",
                      content: `${name} 를 삭제하시겠습니까?`,
                      onConfirm: () => {
                        const filterValue = artistList.filter(
                          (artist) => name !== artist.name
                        );
                        setArtistList(filterValue);
                      },
                    });
                  }}
                >
                  <DeleteIcon />
                </button>
              </div>
            ))
          ) : (
            <div className={S["empty"]}>{"선택한 작가가 없습니다"}</div>
          )}
        </div>
        <SearchArtist
          disabled={artistYn}
          selectedIds={artistList.map((v) => v.id)}
          onSelected={(selected) => setArtistList([...artistList, selected])}
        />
      </div>
    </>
  );
};

export default AddArtist;

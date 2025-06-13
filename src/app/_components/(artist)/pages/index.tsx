"use client";

import { ArtistItemType, getArtistList } from "@/service/artist";
import { TableColumnsType } from "@/types/table";
import APIS from "@/utils/apis";
import { useQuery } from "@tanstack/react-query";
import { Table } from "../../common";
import S from "./styles.module.scss";
import { useRouter } from "next/navigation";
import useDataPageLoading from "@/hooks/useDataPageLoading";
import Image from "next/image";
import { EmptyPhotoIcon } from "@icons/index";

const ArtistList = () => {
  const router = useRouter();
  const { data, isLoading } = useQuery({
    queryKey: [APIS.ARTIST_LIST.queryKey],
    queryFn: () => getArtistList(),
  });

  useDataPageLoading(isLoading);

  // const totalCount = data?.totalCount || 0;
  const listData = data || [];
  // const LISTCOUNT = 10;

  const columns: TableColumnsType<ArtistItemType>[] = [
    {
      header: "이름",
      key: "name",
      width: "100px",
      render: (_row, index) => {
        return <span>{_row.name}</span>;
      },
    },
    {
      header: "이름(영문)",
      key: "nameEn",
      width: "120px",
      render: (_row, index) => {
        return <span>{_row.nameEn}</span>;
      },
    },
    // {
    //   header: "이미지",
    //   key: "artistPhoto",
    //   width: "100px",
    //   render: (_row, index) => {
    //     return (
    //       <div className={S["artistPhoto"]}>
    //         {_row.artistPhoto ? (
    //           <Image
    //             src={_row.artistPhoto}
    //             alt="artist photo"
    //             sizes="200px"
    //             fill
    //           />
    //         ) : (
    //           <EmptyPhotoIcon />
    //         )}
    //       </div>
    //     );
    //   },
    // },
    {
      header: "국적",
      key: "nationality",
      width: "100px",
      render: (_row, index) => {
        return <span>{_row.nationality}</span>;
      },
    },
    {
      header: "생몰연도",
      key: "birthDate",
      width: "100px",
      render: (_row, index) => {
        return (
          <>
            {_row.birthDate}~{_row.deathDate}
          </>
        );
      },
    },
  ];

  return (
    <div className={S["wrap"]}>
      {/* <ListTotal total={totalCount} /> */}
      <Table
        columns={columns}
        fixedRowCount={10}
        data={listData}
        onRowClick={(artist) => router.push(`/artist/detail/${artist.id}`)}
      />
    </div>
  );
};

export default ArtistList;

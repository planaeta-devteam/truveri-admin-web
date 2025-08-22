"use client";

import { ArtistItemType, getArtistList } from "@/service/artist";
import { TableColumnsType } from "@/types/table";
import APIS from "@/utils/apis";
import { useQuery } from "@tanstack/react-query";
import { ListTotal, Pagination, Table } from "../../common";
import S from "./styles.module.scss";
import { usePathname, useRouter } from "next/navigation";
import useDataPageLoading from "@/hooks/useDataPageLoading";
import { EmptyPhotoIcon } from "@icons/index";
import { PageSearchParams } from "@/types/params";
import { getQueryObjectFromSearchParams } from "@/utils/format";

interface Props {
  searchParams: PageSearchParams;
}

const ArtistList = ({ searchParams }: Props) => {
  const router = useRouter();
  const pathname = usePathname();
  const page = searchParams.page;

  const { data, isLoading } = useQuery({
    queryKey: [
      APIS.ARTIST_LIST.queryKey,
      getQueryObjectFromSearchParams(searchParams),
      page,
    ],
    queryFn: () => getArtistList(searchParams),
  });

  useDataPageLoading(isLoading);

  const totalCount = data?.totalCount || 0;
  const listData = data?.data || [];
  const LISTCOUNT = 10;

  const columns: TableColumnsType<ArtistItemType>[] = [
    {
      header: "Artist",
      key: "name",
      width: "300px",
      render: (_row, index) => {
        return <span>{_row.name}</span>;
      },
    },
    {
      header: "Artist Photo",
      key: "artistPhoto",
      width: "200px",
      customEmptyValue: (
        <div className={S["artistPhoto"]}>
          <EmptyPhotoIcon width={60} height={60} />
        </div>
      ),
      render: (_row, index) => {
        return (
          <div className={S["artistPhoto"]}>
            <img src={_row.artistPhoto!} alt="artist photo" sizes="200px" />
          </div>
        );
      },
    },
    {
      header: "Date of Birth",
      key: "birthDate",
      width: "300px",
      render: (_row, index) => {
        return (
          <>
            {_row.birthDate}~{_row.deathDate}
          </>
        );
      },
    },
    {
      header: "Nationality",
      key: "nationality",
      width: "300px",
      render: (_row, index) => {
        return <span>{_row.nationality}</span>;
      },
    },
  ];

  const pageHandler = ({ selected }: { selected: number }) => {
    const query = new URLSearchParams(searchParams);
    query.set("page", String(selected + 1));

    router.push(pathname + "?" + query);
  };

  return (
    <div className={S["wrap"]}>
      <ListTotal total={totalCount} />
      <Table
        columns={columns}
        fixedRowCount={10}
        data={listData}
        onRowClick={(artist) => router.push(`/artist/detail/${artist.id}`)}
      />
      <Pagination
        count={totalCount || 1}
        pageHandler={pageHandler}
        page={Number(page) || 1}
        LISTCOUNT={LISTCOUNT}
      />
    </div>
  );
};

export default ArtistList;

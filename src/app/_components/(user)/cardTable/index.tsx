"use client";

import { TableColumnsType } from "@/types/table";
import { ListTotal, Pagination, Table } from "../../common";
import {
  UserCreateDigitalCardCardType,
  getUserCreateDigitalCardList,
} from "@/service/user";
import APIS from "@/utils/apis";
import { useQuery } from "@tanstack/react-query";
import {
  useParams,
  usePathname,
  useRouter,
  useSearchParams,
} from "next/navigation";
import { PageSearchParams } from "@/types/params";
import { formatDateTime } from "@/utils/format";
import useDataPageLoading from "@/hooks/useDataPageLoading";
import Image from "next/image";
import S from "./styles.module.scss";

const CardTable = () => {
  const router = useRouter();
  const params = useParams();
  const pathname = usePathname();
  const rawSearchParams = useSearchParams();
  const searchParams: PageSearchParams = Object.fromEntries(
    rawSearchParams.entries()
  );

  const userId = params.id as string;
  const page = searchParams.page;

  const { data, isLoading } = useQuery({
    queryKey: [APIS.USER_CREATED.queryKey, userId, page],
    queryFn: () => getUserCreateDigitalCardList(userId, searchParams),
    staleTime: 0,
  });
  useDataPageLoading(isLoading);

  const totalCount = data?.totalCount || 0;
  const list = data?.data || [];
  const LISTCOUNT = 10;

  const historyColumns: TableColumnsType<UserCreateDigitalCardCardType>[] = [
    {
      header: "생성일시",
      key: "createdAt",
      width: "200px",
      render: (_row, index) => {
        const { formattedDate, formattedTime } = formatDateTime(_row.createdAt);
        return (
          <span>
            {formattedDate} {formattedTime}
          </span>
        );
      },
    },
    {
      header: "대표 작품",
      key: "thumbnailImageUrl",
      width: "200px",
      render: (_row, index) => {
        return (
          <>
            {_row.isDeleted ? (
              <span className={S["thumbnail-delete"]}>삭제된 디지털카드</span>
            ) : (
              <div className={S["thumbnail"]}>
                <Image
                  src={_row.thumbnailImageUrl}
                  alt="thumbnail"
                  fill
                  sizes="120px"
                />
              </div>
            )}
          </>
        );
      },
    },
    {
      header: "작품명",
      key: "title",
      width: "336px",
      render: (_row, index) => {
        return <span>{_row.title}</span>;
      },
    },
    {
      header: "추가 정보 유무",
      key: "hasExtra",
      width: "140px",
      render: (_row, index) => {
        return <span>{_row.hasExtra ? "Y" : "N"}</span>;
      },
    },
    {
      header: "정보 열람 요청건",
      key: "accessRequestCount",
      width: "200px",
      render: (_row, index) => {
        return <span>{_row.accessRequestCount.toLocaleString("ko-KR")}</span>;
      },
    },
  ];

  const pageHandler = ({ selected }: { selected: number }) => {
    const query = new URLSearchParams(searchParams);
    query.set("page", String(selected + 1));

    router.push(pathname + "?" + query);
  };

  return (
    <>
      <ListTotal total={totalCount} />
      <Table
        columns={historyColumns}
        fixedRowCount={10}
        data={list}
        noDataText={isLoading ? "Loading..." : "데이터가 없습니다."}
        noDataHeight="400px"
      />
      <Pagination
        count={totalCount || 1}
        pageHandler={pageHandler}
        page={Number(page) || 1}
        LISTCOUNT={LISTCOUNT}
      />
    </>
  );
};

export default CardTable;

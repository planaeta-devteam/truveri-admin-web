"use client";

import {
  UserOpenRequestCardType,
  getUserOpenRequestList,
} from "@/service/user";
import { PageSearchParams } from "@/types/params";
import APIS from "@/utils/apis";
import { useQuery } from "@tanstack/react-query";
import {
  useParams,
  usePathname,
  useRouter,
  useSearchParams,
} from "next/navigation";
import { ListTotal, Pagination, Table } from "../../common";
import { TableColumnsType } from "@/types/table";
import { formatDateTime, getQueryObjectFromSearchParams } from "@/utils/format";
import useDataPageLoading from "@/hooks/useDataPageLoading";
import Image from "next/image";
import S from "./styles.module.scss";

const RequestTable = () => {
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
    queryKey: [APIS.USER_REQUEST.queryKey, userId, page],
    queryFn: () => getUserOpenRequestList(userId, searchParams),
    staleTime: 0,
  });
  useDataPageLoading(isLoading);

  const totalCount = data?.totalCount || 0;
  const list = data?.data || [];
  const LISTCOUNT = 10;

  const pageHandler = ({ selected }: { selected: number }) => {
    const query = new URLSearchParams(searchParams);
    query.set("page", String(selected + 1));

    router.push(pathname + "?" + query);
  };

  const requestColumns: TableColumnsType<UserOpenRequestCardType>[] = [
    {
      header: "열람 요청 일시",
      key: "requestedAt",
      width: "200px",
      render: (_row, index) => {
        const { formattedDate, formattedTime } = formatDateTime(
          _row.requestedAt
        );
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
          <div className={S["thumbnail"]}>
            <Image src={_row.thumbnailImageUrl} alt="thumbnail" fill />
            {_row.thumbnailImageUrl}
          </div>
        );
      },
    },
    {
      header: "요청 작품명",
      key: "title",
      width: "506px",
      render: (_row, index) => {
        const { formattedDate, formattedTime } = formatDateTime(_row.title);
        return (
          <span>
            {formattedDate} {formattedTime}
          </span>
        );
      },
    },
    {
      header: "요청 상태",
      key: "status",
      width: "200px",
      render: (_row, index) => {
        const status = _row.status;
        return (
          <span className={S[`status-${status}`]}>
            {status === "PENDING"
              ? "요청완료"
              : status === "APPROVED"
              ? "수락"
              : "거절"}
          </span>
        );
      },
    },
  ];

  return (
    <>
      <ListTotal total={totalCount} />
      <Table
        columns={requestColumns}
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

export default RequestTable;

"use client";

import { TableColumnsType } from "@/types/table";
import Table from "../../common/table";
import Pagination from "../../common/pagination";
import { usePathname, useRouter } from "next/navigation";
import S from "./styles.module.scss";
import ListTotal from "../../common/listTotal";
import { useQuery } from "@tanstack/react-query";
import APIS from "@/utils/apis";
import { UserScanCardType, getScanList } from "@/service/scan";
import { PageSearchParams } from "@/types/params";
import { formatDateTime, getQueryObjectFromSearchParams } from "@/utils/format";
import useDataPageLoading from "@/hooks/useDataPageLoading";
import Image from "next/image";

interface Props {
  searchParams: PageSearchParams;
}
const ScanList = ({ searchParams }: Props) => {
  const router = useRouter();
  const pathname = usePathname();
  const page = searchParams?.page;

  const { data, isLoading } = useQuery({
    queryKey: [
      APIS.SCAN_LIST.queryKey,
      getQueryObjectFromSearchParams(searchParams),
      page,
    ],
    queryFn: () => getScanList(searchParams),
    staleTime: 0,
  });

  useDataPageLoading(isLoading);

  const totalCount = data?.totalCount || 0;
  const listData = data?.data || [];
  const LISTCOUNT = 10;

  const columns: TableColumnsType<UserScanCardType>[] = [
    {
      header: "스캔 일시",
      key: "scannedAt",
      width: "200px",
      render: (_row, index) => {
        const { formattedDate, formattedTime } = formatDateTime(_row.scannedAt);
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
            {_row?.isDeleted ? (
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
      header: "디지털카드명",
      key: "title",
      width: "40%",
      render: (_row, index) => {
        return <span>{_row.title}</span>;
      },
    },
    {
      header: "회원여부",
      key: "loginId",
      width: "300px",
      render: (_row, index) => {
        const { formattedDate, formattedTime } = formatDateTime(_row.scannedAt);
        return (
          <span
            className={`${S["loginId"]} ${
              _row.isWithdrawn ? S["signout"] : ""
            }`}
          >
            {_row.loginId}
          </span>
        );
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
      <Table columns={columns} fixedRowCount={10} data={listData} />
      <Pagination
        count={totalCount || 1}
        pageHandler={pageHandler}
        page={Number(page) || 1}
        LISTCOUNT={LISTCOUNT}
      />
    </div>
  );
};

export default ScanList;

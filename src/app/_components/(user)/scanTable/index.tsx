"use client";

import { ListTotal, Pagination, Table } from "../../common";
import {
  useParams,
  usePathname,
  useRouter,
  useSearchParams,
} from "next/navigation";
import APIS from "@/utils/apis";
import { useQuery } from "@tanstack/react-query";
import { UserScanCardType, getUserScanList } from "@/service/user";
import { TableColumnsType } from "@/types/table";
import { formatDateTime } from "@/utils/format";
import { PageSearchParams } from "@/types/params";
import useDataPageLoading from "@/hooks/useDataPageLoading";
import Image from "next/image";
import S from "./styles.module.scss";

const ScanTable = () => {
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
    queryKey: [APIS.USER_SCAN.queryKey, userId, page],
    queryFn: () => getUserScanList(userId, searchParams),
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

  const scanColumns: TableColumnsType<UserScanCardType>[] = [
    {
      header: "스캔일시",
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
      width: "353px",
      render: (_row, index) => {
        return <span>{_row.title}</span>;
      },
    },
    {
      header: "작가명",
      key: "artistName",
      width: "353px",
      render: (_row, index) => {
        return <span>{_row.artistName.join(",")}</span>;
      },
    },
  ];

  return (
    <>
      <ListTotal total={totalCount} />
      <Table
        columns={scanColumns}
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

export default ScanTable;

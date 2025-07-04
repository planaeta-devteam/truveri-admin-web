"use client";

import { TableColumnsType } from "@/types/table";
import { formatDateTime, getQueryObjectFromSearchParams } from "@/utils/format";
import { usePathname, useRouter } from "next/navigation";
import ListTotal from "../../common/listTotal";
import Table from "../../common/table";
import Pagination from "../../common/pagination";
import S from "./styles.module.scss";
import { PageSearchParams } from "@/types/params";
import { useQuery } from "@tanstack/react-query";
import APIS from "@/utils/apis";
import { DigitalCardType, getDigitalCardList } from "@/service/photocard";
import useDataPageLoading from "@/hooks/useDataPageLoading";

interface Props {
  searchParams: PageSearchParams;
}
const DigitalCardList = ({ searchParams }: Props) => {
  const router = useRouter();
  const pathname = usePathname();
  const page = searchParams.page;

  const { data, isLoading } = useQuery({
    queryKey: [
      APIS.DIGITALCARD_LIST.queryKey,
      getQueryObjectFromSearchParams(searchParams),
      page,
    ],
    queryFn: () => getDigitalCardList(searchParams),
    staleTime: 0,
  });

  useDataPageLoading(isLoading);

  const totalCount = data?.totalCount || 0;
  const listData = data?.data;
  const LISTCOUNT = 10;

  const columns: TableColumnsType<DigitalCardType>[] = [
    {
      header: "디지털카드명",
      key: "title",
      width: "100%",
      render: (_row, index) => <span>{_row.title}</span>,
    },
    {
      header: "생성회원",
      key: "loginId",
      width: "400px",
      render: (_row, index) => (
        <span className={_row.isDeletedUser ? S["signout"] : S["signin"]}>
          {_row.loginId}
        </span>
      ),
    },
    {
      header: "생성일자",
      key: "createdAt",
      width: "400px",
      render: (_row, index) => {
        const { formattedDate, formattedTime } = formatDateTime(_row.createdAt);
        return (
          <span>
            {formattedDate} {formattedTime}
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
      <Table
        isLoading={isLoading}
        columns={columns}
        fixedRowCount={10}
        height="760px"
        data={listData || []}
        noDataText="데이터가 없습니다."
        onRowClick={(row) =>
          router.push(`/digitalcard/detail/${row.id}?tab=ADDED`)
        }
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

export default DigitalCardList;

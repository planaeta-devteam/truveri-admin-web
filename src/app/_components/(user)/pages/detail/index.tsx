"use client";

import ListTotal from "@/app/_components/common/listTotal";
import S from "./styles.module.scss";
import { Pagination, Table } from "@/app/_components/common";
import { TableColumnsType } from "@/types/table";
import {
  UserCreateDigitalCardCardType,
  UserOpenRequestCardType,
  UserScanCardType,
} from "@/service/user";
import { usePathname, useRouter } from "next/navigation";
import { PageSearchParams } from "@/types/params";

interface Props {
  searchParams: PageSearchParams;
}
const UserDetailPage = ({ searchParams }: Props) => {
  const router = useRouter();
  const pathname = usePathname();
  const tab = searchParams.tab;
  const page = searchParams.page;

  console.log("--tab ::", tab);

  const totalCount = 34;
  const listData = [];
  const LISTCOUNT = 10;

  const scanColumns: TableColumnsType<UserScanCardType>[] = [];
  const historyColumns: TableColumnsType<UserCreateDigitalCardCardType>[] = [];
  const requestColumns: TableColumnsType<UserOpenRequestCardType>[] = [];

  const pageHandler = ({ selected }: { selected: number }) => {
    const query = new URLSearchParams(searchParams);
    query.set("page", String(selected + 1));

    router.push(pathname + "?" + query);
  };

  return (
    <div className={S["wrap"]}>
      <ListTotal total={34} />
      <Table
        columns={
          tab === "SCAN"
            ? scanColumns
            : tab === "HISTORY"
            ? historyColumns
            : requestColumns
        }
        fixedRowCount={10}
        height="760px"
        data={[]}
        noDataText="데이터가 없습니다."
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

export default UserDetailPage;

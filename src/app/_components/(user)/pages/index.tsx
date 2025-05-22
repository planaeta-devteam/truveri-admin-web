"use client";

import { usePathname, useRouter } from "next/navigation";
import ListTotal from "../../common/listTotal";
import Pagination from "../../common/pagination";
import Table from "../../common/table";
import S from "./styles.module.scss";
import { TableColumnsType } from "@/types/table";
import { formatDateTime } from "@/utils/format";
import { PageSearchParams } from "@/types/params";

interface Props {
  searchParams: PageSearchParams;
}
const UserPage = ({ searchParams }: Props) => {
  const router = useRouter();
  const pathname = usePathname();
  const page = searchParams.page;

  const userList = [
    {
      id: 1,
      userId: "example1111",
      name: "홍길동",
      birth: "2000.12.12",
      jender: "F",
      phone: "010-1111-2222",
      signinDate: new Date("2025.03.03"),
      signoutDate: null,
    },
    {
      id: 2,
      userId: "example2222",
      name: "김길동",
      birth: "2010.05.05",
      jender: "F",
      phone: "010-3333-4444",
      signinDate: new Date("2025.04.01").toISOString(),
      signoutDate: new Date("2025.04.02").toISOString(),
    },
  ];

  const totalCount = 60;
  const LISTCOUNT = userList.length;

  const columns: TableColumnsType<(typeof userList)[0]>[] = [
    {
      header: "회원ID",
      key: "userId",
      width: "200px",
      render: (_row, index) => (
        <span className={!!_row.signoutDate ? S["signout"] : ""}>
          {_row.userId}
        </span>
      ),
    },
    {
      header: "실명",
      key: "name",
      width: "100px",
      render: (_row, index) => (
        <span className={!!_row.signoutDate ? S["signout"] : ""}>
          {_row.name}
        </span>
      ),
    },
    {
      header: "생년월일",
      key: "birth",
      width: "200px",
      render: (_row, index) => (
        <span className={!!_row.signoutDate ? S["signout"] : ""}>
          {_row.birth}
        </span>
      ),
    },
    {
      header: "성별",
      key: "jender",
      width: "80px",
      render: (_row, index) => (
        <span className={!!_row.signoutDate ? S["signout"] : ""}>
          {_row.jender}
        </span>
      ),
    },
    {
      header: "휴대폰번호",
      key: "phone",
      width: "200px",
      render: (_row, index) => (
        <span className={!!_row.signoutDate ? S["signout"] : ""}>
          {_row.phone}
        </span>
      ),
    },
    {
      header: "가입일자",
      key: "signinDate",
      width: "200px",
      render: (_row, index) => (
        <span className={!!_row.signoutDate ? S["signout"] : ""}>
          {formatDateTime(_row.signinDate).formattedDate}
        </span>
      ),
    },
    {
      header: "탈퇴일자",
      key: "signoutDate",
      width: "200px",
      render: (_row, index) => (
        <span>
          {_row.signoutDate
            ? formatDateTime(_row.signoutDate).formattedDate
            : ""}
        </span>
      ),
    },
  ];

  const pageHandler = ({ selected }: { selected: number }) => {
    const query = new URLSearchParams(searchParams);
    query.set("page", String(selected + 1));

    router.push(pathname + "?" + query);
  };

  return (
    <div className={S["wrap"]}>
      <ListTotal total={10} />
      <Table
        columns={columns}
        fixedRowCount={10}
        height="760px"
        data={userList}
        noDataText="데이터가 없습니다."
        onRowClick={(row) => router.push(`/user/${row.id}`)}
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

export default UserPage;

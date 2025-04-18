"use client";

import { TableColumnsType } from "@/types/table";
import { formatDateTime } from "@/utils/format";
import { usePathname, useRouter } from "next/navigation";
import ListTotal from "../../common/listTotal";
import Table from "../../common/table";
import Pagination from "../../common/pagination";
import S from "./styles.module.scss";
import { PageSearchParams } from "@/types/params";

interface Props {
  page: string;
  searchParams?: PageSearchParams;
}
const DigitalCardList = ({ page, searchParams }: Props) => {
  const router = useRouter();
  const pathname = usePathname();
  const userList = [
    {
      id: 1,
      createDate: new Date("2025.03.03"),
      createdUser: {
        name: "example1111",
        signout: false,
      },
      digitalcardName:
        "디지털카드명 노출 영역입니다. 영역 초과시 말줄임 됩니다.디지털카드명 노출 영역입니다. 영역 초과시 말줄임 됩니다.디지털카드명 노출 영역입니다. 영역 초과시 말줄임 됩니다.",
    },
    {
      id: 2,
      createDate: new Date("2025.03.03"),
      createdUser: {
        name: "example222",
        signout: true,
      },
      digitalcardName:
        "디지털카드명 노출 영역입니다. 영역 초과시 말줄임 됩니다.",
    },
    {
      id: 3,
      createDate: new Date("2025.03.03"),
      createdUser: {
        name: "example333",
        signout: false,
      },
      digitalcardName:
        "디지털카드명 노출 영역입니다. 영역 초과시 말줄임 됩니다.",
    },
  ];

  const totalCount = 60;
  const LISTCOUNT = userList.length;

  const columns: TableColumnsType<(typeof userList)[0]>[] = [
    {
      header: "생성일자",
      key: "createDate",
      width: "200px",
      render: (_row, index) => (
        <span>{formatDateTime(_row.createDate).formattedDate}</span>
      ),
    },
    {
      header: "디지털카드명",
      key: "digitalcardName",
      width: "200px",
      render: (_row, index) => <span>{_row.digitalcardName}</span>,
    },
    {
      header: "생성회원",
      key: "createdUser",
      width: "200px",
      render: (_row, index) => (
        <span className={_row.createdUser.signout ? S["signout"] : ""}>
          {_row.createdUser.name}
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
        data={userList}
        onRowClick={(row) => router.push(`/digitalcard/${row.id}`)}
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

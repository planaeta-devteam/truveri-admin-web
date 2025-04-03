"use client";

import { TableColumnsType } from "@/types/table";
import Table from "../../common/table";
import Pagination from "../../common/pagination";
import { usePathname, useRouter } from "next/navigation";
import S from "./styles.module.scss";
import { formatNumber } from "@/utils/format";

interface Props {
  page: string;
}
const ScanPage = ({ page }: Props) => {
  const router = useRouter();
  const pathname = usePathname();
  const scanList = [
    {
      id: 1,
      date: new Date().toUTCString(),
      productName:
        "작품명 1 길게 길게길게 길게 기이이이일게에에에에에에 길게 길게길게 길게 기이이이일게에에에에에에",
      user: { id: "email or id", status: "ON" },
    },
    {
      id: 2,
      date: new Date().toUTCString(),
      productName:
        "작품명 2 길게 길게길게 길게 기이이이일 게에에에에에에 길게 길게길게 길게 기이이이일 게에에에에에에",
      user: { id: "email or id", status: "OFF" },
    },
    {
      id: 3,
      date: new Date().toUTCString(),
      productName: "작품명 3",
      user: null,
    },
  ];

  const totalCount = 60;
  const LISTCOUNT = scanList.length;

  const columns: TableColumnsType<(typeof scanList)[0]>[] = [
    {
      header: "스캔일시",
      key: "date",
      width: "300px",
      render: (_row, index) => (
        <span>{new Date(_row.date).toLocaleString()}</span>
      ),
    },
    {
      header: "스캔대상",
      key: "productName",
    },
    {
      header: "회원여부",
      key: "user",
      width: "200px",
      render: (_row, index) => (
        <span className={_row.user?.status !== "ON" ? S["dimm"] : ""}>
          {_row.user?.id}
        </span>
      ),
    },
  ];

  const pageHandler = ({ selected }: { selected: number }) => {
    router.push(`${pathname}?page=${selected + 1}`);
  };

  return (
    <div className={S["wrap"]}>
      <p className={S["total"]}>
        총 <span>{formatNumber(totalCount)}</span>건
      </p>
      <Table columns={columns} fixedRowCount={10} data={scanList} />
      <Pagination
        count={totalCount || 1}
        pageHandler={pageHandler}
        page={Number(page) || 1}
        LISTCOUNT={LISTCOUNT}
      />
    </div>
  );
};

export default ScanPage;

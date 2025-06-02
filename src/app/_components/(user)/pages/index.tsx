"use client";

import { usePathname, useRouter } from "next/navigation";
import ListTotal from "../../common/listTotal";
import Pagination from "../../common/pagination";
import Table from "../../common/table";
import S from "./styles.module.scss";
import { TableColumnsType } from "@/types/table";
import {
  formatBirthDate,
  formatDateTime,
  formatPhoneNumber,
  getQueryObjectFromSearchParams,
} from "@/utils/format";
import { PageSearchParams } from "@/types/params";
import { useQuery } from "@tanstack/react-query";
import APIS from "@/utils/apis";
import { getUserList } from "@/service/user";
import useDataPageLoading from "@/hooks/useDataPageLoading";

interface Props {
  searchParams: PageSearchParams;
}
const UserPage = ({ searchParams }: Props) => {
  const router = useRouter();
  const pathname = usePathname();
  const page = searchParams.page;

  const { data, isLoading } = useQuery({
    queryKey: [
      APIS.USER_LIST.queryKey,
      getQueryObjectFromSearchParams(searchParams),
      page,
    ],
    queryFn: () => getUserList(searchParams),
    staleTime: 0,
  });
  useDataPageLoading(isLoading);

  const totalCount = data?.totalCount || 0;
  const userList = data?.data || [];
  const LISTCOUNT = 10;

  const columns: TableColumnsType<(typeof userList)[0]>[] = [
    {
      header: "회원 아이디",
      key: "loginId",
      width: "200px",
      render: (_row, index) => (
        <span className={!!_row.withdrawnAt ? S["signout"] : ""}>
          {_row.loginId}
        </span>
      ),
    },
    {
      header: "실명",
      key: "name",
      width: "140px",
      render: (_row, index) => (
        <span className={!!_row.withdrawnAt ? S["signout"] : ""}>
          {_row.name}
        </span>
      ),
    },
    {
      header: "생년월일",
      key: "birthDate",
      width: "200px",
      render: (_row, index) => (
        <span className={!!_row.withdrawnAt ? S["signout"] : ""}>
          {formatBirthDate(_row.birthDate)}
        </span>
      ),
    },
    {
      header: "성별",
      key: "gender",
      width: "140px",
      render: (_row, index) => {
        const gender = !_row.gender
          ? "-"
          : _row.gender === "MALE"
          ? "남자"
          : "여자";
        return (
          <span className={!!_row.withdrawnAt ? S["signout"] : ""}>
            {gender}
          </span>
        );
      },
    },
    {
      header: "휴대폰번호",
      key: "phone",
      width: "220px",
      render: (_row, index) => (
        <span className={!!_row.withdrawnAt ? S["signout"] : ""}>
          {formatPhoneNumber(_row.phone)}
        </span>
      ),
    },
    {
      header: "가입일자",
      key: "createdAt",
      width: "200px",
      render: (_row, index) => (
        <span className={!!_row.withdrawnAt ? S["signout"] : ""}>
          {formatDateTime(_row.createdAt).formattedDate}
        </span>
      ),
    },
    {
      header: "탈퇴일자",
      key: "withdrawnAt",
      width: "200px",
      render: (_row, index) => (
        <span>
          {_row.withdrawnAt
            ? formatDateTime(_row.withdrawnAt).formattedDate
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
      <ListTotal total={totalCount} />
      <Table
        columns={columns}
        fixedRowCount={10}
        height="760px"
        data={userList}
        noDataText={isLoading ? "Loading..." : "데이터가 없습니다."}
        onRowClick={(row) => router.push(`/user/${row.userId}`)}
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

"use client";

import { useQuery } from "@tanstack/react-query";
import S from "./styles.module.scss";
import APIS from "@/utils/apis";
import { getUserDetail } from "@/service/user";
import { formatDateTime } from "@/utils/format";

interface Props {
  userId: string;
}

const UserInfo = ({ userId }: Props) => {
  const { data: detailData } = useQuery({
    queryKey: [APIS.USER_DETAIL.queryKey, userId],
    queryFn: () => getUserDetail(userId),
  });

  const gender = !detailData?.gender
    ? "-"
    : detailData?.gender === "MALE"
    ? "남자"
    : "여자";

  return (
    <table className={S["info"]}>
      <thead>
        <tr>
          <td>회원 아이디</td>
          <td>실명</td>
          <td>생년월일</td>
          <td>성별</td>
          <td>휴대폰번호</td>
          <td>가입일자</td>
          <td>탈퇴일자</td>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>{detailData?.loginId || "-"}</td>
          <td>{detailData?.name || "-"}</td>
          <td>{detailData?.birthDate || "-"}</td>
          <td>{gender}</td>
          <td>{detailData?.phone || "-"}</td>
          <td>
            {detailData?.createdAt
              ? formatDateTime(detailData?.createdAt).formattedDate
              : "-"}
          </td>
          <td>
            {detailData?.withdrawnAt
              ? formatDateTime(detailData?.withdrawnAt).formattedDate
              : "-"}
          </td>
        </tr>
      </tbody>
    </table>
  );
};

export default UserInfo;

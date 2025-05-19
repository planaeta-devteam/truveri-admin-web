"use client";

import { useQuery } from "@tanstack/react-query";
import S from "./styles.module.scss";
import APIS from "@/utils/apis";
import { DigitalCardUpdate, getDigitalCardHistory } from "@/service/photocard";
import { formatDateTime } from "@/utils/format";
import NoData from "../noData";
import useDataPageLoading from "@/hooks/useDataPageLoading";
import { DIGITALCARD_HISTORY_FIELD } from "@/constants/digitalcard";

interface Props {
  id: string;
}
const ModifyHistory = ({ id }: Props) => {
  const { data, isLoading, isError } = useQuery({
    queryKey: [APIS.DIGITALCARD_HISTORY.queryKey, id],
    queryFn: () => getDigitalCardHistory(Number(id)),
  });
  useDataPageLoading(isLoading);

  return isLoading ? (
    <div>Loading ...</div>
  ) : isError ? (
    <NoData txt="잠시 후 다시 시도해주세요." />
  ) : !data?.length ? (
    <NoData txt="수정 내역이 없습니다." />
  ) : (
    <ul>
      {data?.map((history) => {
        return (
          <li key={history.updatedAt} className={S["card"]}>
            <p className={S["date"]}>
              {formatDateTime(history.updatedAt).formattedDate}
            </p>
            <ul className={S["history"]}>
              {history.updates?.map((updateData) =>
                setUpdateListView(updateData)
              )}
            </ul>
          </li>
        );
      })}
    </ul>
  );
};

function setHistoryType<T>(from: string, to: string, field: string) {
  const before = !!from
    ? field === "price"
      ? Number(from).toLocaleString() + "원"
      : from
    : null;
  const after = !!to
    ? field === "price"
      ? Number(to).toLocaleString() + "원"
      : to
    : null;
  if (!after) {
    return (
      <div className={S["row"]}>
        <span className={`${S["type"]} ${S["delete"]}`}>삭제</span>
        <p className={S["value"]}>{before}</p>
      </div>
    );
  }
  if (!before && after) {
    return (
      <div className={S["row"]}>
        <span className={`${S["type"]} ${S["add"]}`}>추가</span>
        <p className={S["value"]}>{after}</p>
      </div>
    );
  }
  return (
    <>
      <div className={S["row"]}>
        <span className={`${S["type"]} ${S["before"]}`}>수정 전</span>
        <p className={`${S["value"]} ${S["before"]}`}>{before}</p>
      </div>
      <div className={S["row"]}>
        <span className={`${S["type"]} ${S["after"]}`}>수정 후</span>
        <p className={S["value"]}>{after}</p>
      </div>
    </>
  );
}

const setUpdateListView = (updateData: DigitalCardUpdate) => {
  return (
    <li>
      <p className={S["field"]}>
        {DIGITALCARD_HISTORY_FIELD[updateData.field]}
      </p>
      {setHistoryType(updateData.from, updateData.to, updateData.field)}
    </li>
  );
};

export default ModifyHistory;

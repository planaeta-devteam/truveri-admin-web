"use client";

import { useQuery } from "@tanstack/react-query";
import S from "./styles.module.scss";
import APIS from "@/utils/apis";
import { DigitalCardUpdate, getDigitalCardHistory } from "@/service/photocard";
import { formatDateTime } from "@/utils/format";
import NoData from "../noData";
import useDataPageLoading from "@/hooks/useDataPageLoading";
import { DIGITALCARD_LABEL, DigitalCardField } from "@/constants/digitalcard";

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
      {data?.map(({ date, changes }) => {
        return (
          <li key={date} className={S["card"]}>
            <p className={S["date"]}>{formatDateTime(date).formattedDate}</p>
            <ul className={S["history"]}>
              {changes?.map((updateData) => setUpdateListView(updateData))}
            </ul>
          </li>
        );
      })}
    </ul>
  );
};

function setHistoryType<T>(from: string, to: string) {
  if (!to) {
    return (
      <div className={S["row"]}>
        <span className={`${S["type"]} ${S["delete"]}`}>삭제</span>
        <p className={S["value"]}>{from}</p>
      </div>
    );
  }
  if (!from && to) {
    return (
      <div className={S["row"]}>
        <span className={`${S["type"]} ${S["add"]}`}>추가</span>
        <p className={S["value"]}>{to}</p>
      </div>
    );
  }
  return (
    <>
      <div className={S["row"]}>
        <span className={`${S["type"]} ${S["before"]}`}>수정 전</span>
        <p className={`${S["value"]} ${S["before"]}`}>{from}</p>
      </div>
      <div className={S["row"]}>
        <span className={`${S["type"]} ${S["after"]}`}>수정 후</span>
        <p className={S["value"]}>{to}</p>
      </div>
    </>
  );
}

const setFieldName = (field: DigitalCardField, artistName?: string) => {
  if (artistName) return `${artistName}_${DIGITALCARD_LABEL[field]}`;
  return DIGITALCARD_LABEL[field];

  // switch (field) {
  //   case "artistNameEn":
  //   case "artistNameEtc":
  //   case "birth-death":
  //   case "nationality":
  //     return `${artistName}_${DIGITALCARD_LABEL[field]}`;
  //   default:
  //     return DIGITALCARD_LABEL[field];
  // }
};

const setUpdateListView = ({ field, from, to }: DigitalCardUpdate) => {
  return (
    <li>
      <p className={S["field"]}>{setFieldName(field)}</p>
      {setHistoryType(from, to)}
    </li>
  );
};

export default ModifyHistory;

"use client";

import { useQuery } from "@tanstack/react-query";
import S from "./styles.module.scss";
import APIS from "@/utils/apis";
import { DigitalCardUpdate, getDigitalCardHistory } from "@/service/photocard";
import { formatDateTime } from "@/utils/format";
import NoData from "../noData";
import useDataPageLoading from "@/hooks/useDataPageLoading";
import {
  DIGITALCARD_HISTORY,
  DigitalCardField,
  ECHO_NAME,
} from "@/constants/digitalcard";
import { Fragment } from "react";
import { parseJSONString } from "@/utils/handler";
import React from "react";

interface Props {
  id: number;
}
const ModifyHistory = ({ id }: Props) => {
  const { data, isLoading, isError } = useQuery({
    queryKey: [APIS.DIGITALCARD_HISTORY.queryKey, id],
    queryFn: () => getDigitalCardHistory(id),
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
            <p className={S["date"]}>
              <span>{formatDateTime(date).formattedDate}</span>
              <span className={S["time"]}>
                {formatDateTime(date).formattedFullTime}
              </span>
            </p>
            <ul className={S["history"]}>
              {changes?.map((updateData, index) => (
                <Fragment key={`${updateData.field}_${index}`}>
                  {setUpdateListView(updateData)}
                </Fragment>
              ))}
            </ul>
          </li>
        );
      })}
    </ul>
  );
};

function setHistoryType<T>(from: string, to: string, field: DigitalCardField) {
  const fixedContentFormat = (txt: string) => {
    if (field === "productionYear" || field === "sizeEtc") return txt;

    const parsed = parseJSONString(txt);

    if (typeof parsed === "string") {
      return parsed;
    }

    if (typeof parsed === "number") {
      return parsed.toLocaleString("ko-KR");
    }

    if (Array.isArray(parsed)) {
      return parsed.map((content, index) => (
        <React.Fragment
          key={`${content?.title || content?.value || "item"}_${index}`}
        >
          <span>{content?.year}</span>
          <span>{content?.title || content?.content || content?.value}</span>
        </React.Fragment>
      ));
    }

    return "-";
  };

  if (!to) {
    return (
      <div className={S["row"]}>
        <span className={`${S["type"]} ${S["delete"]}`}>삭제</span>
        <p className={S["value"]}>{fixedContentFormat(from)}</p>
      </div>
    );
  }
  if (!from && to) {
    return (
      <div className={S["row"]}>
        <span className={`${S["type"]} ${S["add"]}`}>추가</span>
        <p className={S["value"]}>{fixedContentFormat(to)}</p>
      </div>
    );
  }
  return (
    <>
      <div className={S["row"]}>
        <span className={`${S["type"]} ${S["before"]}`}>수정 전</span>
        <p className={`${S["value"]} ${S["before"]}`}>
          {fixedContentFormat(from)}
        </p>
      </div>
      <div className={S["row"]}>
        <span className={`${S["type"]} ${S["after"]}`}>수정 후</span>
        <p className={S["value"]}>{fixedContentFormat(to)}</p>
      </div>
    </>
  );
}

const setFieldName = (field: DigitalCardField, artistName?: string) => {
  if (artistName) return `${artistName}_${DIGITALCARD_HISTORY[field]}`;
  return DIGITALCARD_HISTORY[field];
};

const setUpdateListView = ({ field, from, to }: DigitalCardUpdate) => {
  if (!DIGITALCARD_HISTORY[field]) return;

  if (field === "echoName") {
    from = ECHO_NAME[from as keyof typeof ECHO_NAME];
    to = ECHO_NAME[to as keyof typeof ECHO_NAME];
  }

  return (
    <li>
      <p className={S["field"]}>{setFieldName(field)}</p>
      {setHistoryType(from, to, field)}
    </li>
  );
};

export default ModifyHistory;

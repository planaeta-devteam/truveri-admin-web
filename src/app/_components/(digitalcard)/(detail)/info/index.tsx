"use client";

import S from "./styles.module.scss";
import { useQuery } from "@tanstack/react-query";
import APIS from "@/utils/apis";
import {
  GetDigitalCardDetailType,
  getDigitalCardDetail,
} from "@/service/photocard";
import Image from "next/image";
import { formatDateTime } from "@/utils/format";
import React from "react";
import useDataPageLoading from "@/hooks/useDataPageLoading";
import NoData from "../noData";
import {
  DIGITALCARD_INFO,
  DIGITALCARD_LABEL,
  DigitalCardField,
  ECHO_NAME,
} from "@/constants/digitalcard";

interface Props {
  id: string;
}
const DetailInfo = ({ id }: Props) => {
  const { data, isLoading, isError } = useQuery({
    queryKey: [APIS.DIGITALCARD_DETAIL.queryKey, id],
    queryFn: () => getDigitalCardDetail(Number(id)),
  });
  useDataPageLoading(isLoading);

  const setView = (key: DigitalCardField) => {
    const val = data?.[key];

    if (!val) return;

    if (key === "echoName") {
      return (
        <li>
          <label>{DIGITALCARD_INFO[key]}</label>
          <p>{ECHO_NAME[val as keyof typeof ECHO_NAME]}</p>
        </li>
      );
    }

    if (key === "createdAt") {
      const formattedDate = formatDateTime(val as string);
      return (
        <li>
          <label>{DIGITALCARD_INFO[key]}</label>
          <p>
            {formattedDate.formattedDate + " " + formattedDate.formattedTime}
          </p>
        </li>
      );
    }

    if (key === "thumbnailImageUrl") {
      return (
        <li className={S["thumbnail"]}>
          {/* <img src={val as string} alt="" /> */}
          <Image
            src={val as string}
            alt="thumbnail"
            fill
            sizes="402px"
            priority
            fetchPriority="high"
          />
        </li>
      );
    }

    return (
      <li>
        <label>{DIGITALCARD_INFO[key]}</label>
        <p>{typeof val === "string" ? val : val.join(",")}</p>
      </li>
    );
  };

  return isLoading ? (
    <div>Loading ...</div>
  ) : isError ? (
    <NoData txt="잠시 후 다시 시도해주세요." />
  ) : !data ? (
    <NoData txt="데이터가 없습니다." />
  ) : (
    <>
      <h3 className={S["title"]}>기본정보</h3>
      <div className={S["infoWrap"]}>
        <ul className={S["info"]}>
          {(
            Object.keys(DIGITALCARD_INFO) as Array<
              keyof GetDigitalCardDetailType
            >
          ).map((key) => (
            <React.Fragment key={key}>{setView(key)}</React.Fragment>
          ))}
        </ul>
      </div>
    </>
  );
};

export default DetailInfo;

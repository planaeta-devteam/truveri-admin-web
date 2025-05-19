"use client";

import S from "./styles.module.scss";
import { useQuery } from "@tanstack/react-query";
import APIS from "@/utils/apis";
import {
  GetDigitalCardExtraType,
  getDigitalCardExtra,
} from "@/service/photocard";
import useDataPageLoading from "@/hooks/useDataPageLoading";
import { DIGITALCARD_EXTRA } from "@/constants/digitalcard";
import NoData from "../noData";

interface Props {
  id: string;
}
const CardInfo = ({ id }: Props) => {
  const { data, isLoading, isError } = useQuery({
    queryKey: [APIS.DIGITALCARD_EXTRA.queryKey, id],
    queryFn: () => getDigitalCardExtra(Number(id)),
  });
  useDataPageLoading(isLoading);

  const setView = (key: keyof GetDigitalCardExtraType) => {
    const val = data?.[key];

    if (!val) return "-";

    if (key === "price") {
      return <p>{val.toLocaleString()} 원</p>;
    }

    if (typeof val === "string") {
      return <p>{val}</p>;
    }

    if (typeof val === "number") {
      return <p>{val.toLocaleString()}</p>;
    }
    return (val as string[]).map((url, index) => (
      <p key={index} className={S["list"]}>
        {url}
      </p>
    ));
  };

  return isLoading ? (
    <div>Loading ...</div>
  ) : isError ? (
    <NoData txt="잠시 후 다시 시도해주세요." />
  ) : !data ? (
    <NoData txt="데이터가 없습니다." />
  ) : (
    <ul className={S["info"]}>
      {(
        Object.keys(DIGITALCARD_EXTRA) as Array<keyof GetDigitalCardExtraType>
      ).map((key) => (
        <li key={key}>
          <label>{DIGITALCARD_EXTRA[key]}</label>
          <div className={S["value"]}>{setView(key)}</div>
        </li>
      ))}
    </ul>
  );
};

export default CardInfo;

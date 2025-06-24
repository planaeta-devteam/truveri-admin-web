"use client";

import S from "./styles.module.scss";
import { useQuery } from "@tanstack/react-query";
import APIS from "@/utils/apis";
import {
  GetDigitalCardExtraType,
  getDigitalCardExtra,
} from "@/service/photocard";
import useDataPageLoading from "@/hooks/useDataPageLoading";
import { DIGITALCARD_EXTRA, DigitalCardField } from "@/constants/digitalcard";
import NoData from "../noData";
import { parseJSONString } from "@/utils/handler";

interface Props {
  id: number;
}
const CardInfo = ({ id }: Props) => {
  const { data, isLoading, isError } = useQuery({
    queryKey: [APIS.DIGITALCARD_EXTRA.queryKey, id],
    queryFn: () => getDigitalCardExtra(id),
  });
  useDataPageLoading(isLoading);

  const setView = (key: DigitalCardField) => {
    const val = data?.[key];

    // if (key === "price") {
    //   return data?.price
    //     ? `${data.price.toLocaleString("ko-KR")} KRW`
    //     : data?.priceUsd
    //     ? `${data.priceUsd.toLocaleString("ko-KR")} USD`
    //     : "-";
    // }

    if (!val || (Array.isArray(val) && !val.length)) return "-";

    // if (key === "provenance") {
    //   const provenanceList: { year: string; content: string }[] =
    //     parseJSONString(val);
    //   return provenanceList.length ? (
    //     <ul className={S["provinence"]}>
    //       {provenanceList.map((provenance, index) => (
    //         <li
    //           key={`${index}_${provenance.content}`}
    //           className={S["provinence-item"]}
    //         >
    //           <span>{provenance.year}</span>
    //           <p>{provenance.content}</p>
    //         </li>
    //       ))}
    //     </ul>
    //   ) : (
    //     "-"
    //   );
    // }

    if (typeof val === "string") {
      return <p>{val}</p>;
    }

    if (typeof val === "number") {
      return <p>{val.toLocaleString("ko-KR")}</p>;
    }

    if (val as string[]) {
      val.length;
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
      {Object.entries(DIGITALCARD_EXTRA).map(([key, label]) => {
        if (key === "priceUsd") return;
        return (
          <li key={key}>
            <label>{label}</label>
            <div className={S["value"]}>
              {setView(key as keyof GetDigitalCardExtraType)}
            </div>
          </li>
        );
      })}
    </ul>
  );
};

export default CardInfo;

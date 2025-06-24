"use client";

import APIS from "@/utils/apis";
import S from "./styles.module.scss";
import { useQuery } from "@tanstack/react-query";
import { getDigitalCardRequests } from "@/service/photocard";
import { formatDateTime } from "@/utils/format";
import NoData from "../noData";
import useDataPageLoading from "@/hooks/useDataPageLoading";
import { DIGITALCARD_OPEN_REQUEST, REQ_STATUS } from "@/constants/digitalcard";

interface Props {
  id: number;
}
const OpenRequest = ({ id }: Props) => {
  const { data, isLoading, isError } = useQuery({
    queryKey: [APIS.DIGITALCARD_REQUESTS.queryKey, id],
    queryFn: () => getDigitalCardRequests(id),
  });

  useDataPageLoading(isLoading);

  return isLoading ? (
    <div>Loading ...</div>
  ) : isError ? (
    <NoData txt="잠시 후 다시 시도해주세요." />
  ) : !data?.length ? (
    <NoData txt="요청 현황이 없습니다." />
  ) : (
    <ul className={S["container"]}>
      {data?.map((req) => {
        return (
          <li className={S["card"]} key={req.id}>
            <p className={S["req-date"]}>
              {formatDateTime(req.requestedAt).formattedDate}
            </p>
            <span className={`${S["req-status"]} ${S[req.status]}`}>
              {REQ_STATUS[req.status]}
            </span>
            {req.status !== "PENDING" && (
              <p className={`${S["res-msg"]} ${S[req.status]}`}>
                {req.responseMessage ||
                  (req.status === "APPROVED"
                    ? "수락 메세지 없음"
                    : "거절 메시지 없음")}
              </p>
            )}
            <p className={S["req-user"]}>
              <span>요청자</span>
              {req.loginId}
            </p>
            <p className={S["req-msg"]}>
              {req.requestMessage || "요청 메시지 없음"}
            </p>
            <ul className={S["req-list"]}>
              {req.workProofRequested && (
                <li>{DIGITALCARD_OPEN_REQUEST["workProofRequested"]}</li>
              )}
              {req.workIndexImageRequested && (
                <li>{DIGITALCARD_OPEN_REQUEST["workIndexImageRequested"]}</li>
              )}
              {req.provenanceRequested && (
                <li>{DIGITALCARD_OPEN_REQUEST["provenanceRequested"]}</li>
              )}
              {req.additionalMediaRequested && (
                <li>{DIGITALCARD_OPEN_REQUEST["additionalMediaRequested"]}</li>
              )}
              {req.eCatalogRequested && (
                <li>{DIGITALCARD_OPEN_REQUEST["eCatalogRequested"]}</li>
              )}
              {req.priceRequested && (
                <li>{DIGITALCARD_OPEN_REQUEST["priceRequested"]}</li>
              )}
              {req.emailRequested && (
                <li>{DIGITALCARD_OPEN_REQUEST["emailRequested"]}</li>
              )}
            </ul>
          </li>
        );
      })}
    </ul>
  );
};

export default OpenRequest;

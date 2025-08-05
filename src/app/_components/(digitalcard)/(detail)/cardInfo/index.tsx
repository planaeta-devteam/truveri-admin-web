"use client";

import S from "./styles.module.scss";
import { useQuery } from "@tanstack/react-query";
import APIS from "@/utils/apis";
import {
  GetDigitalCardExtraType,
  getDigitalCardExtra,
} from "@/service/photocard";
import useDataPageLoading from "@/hooks/useDataPageLoading";
import {
  DIGITALCARD_EXTRA,
  DIGITALCARD_LABEL,
  DigitalCardField,
} from "@/constants/digitalcard";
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

    if (!val || (Array.isArray(val) && !val.length)) return "-";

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

  if (isLoading) return <div>Loading ...</div>;
  if (isError) return <NoData txt="잠시 후 다시 시도해주세요" />;
  if (!data) return <NoData txt="데이터가 없습니다" />;

  const {
    remarkText,
    // remarkImageUrl,
    remarkImageFileName,
    additionalMediaFileNames,
    artWorkVideo,
    artistCertificateFileName,
    workProofFileName,
    workIndexImageFileName,
  } = data;

  return (
    <ul className={S["info"]}>
      <li>
        <label>{DIGITALCARD_LABEL.additionalMediaFileNames}</label>
        <div className={S["value"]}>
          {additionalMediaFileNames.length
            ? additionalMediaFileNames.map(
                (fileName: string, index: number) => (
                  <p key={`${fileName}_${index}`} className={S["list"]}>
                    {fileName}
                  </p>
                )
              )
            : "-"}
        </div>
      </li>
      <li>
        <label>{DIGITALCARD_LABEL.artWorkVideo}</label>
        <div className={S["value"]}>
          {artWorkVideo.length
            ? artWorkVideo.map((url: string, index: number) => (
                <p key={`${url}_${index}`} className={S["list"]}>
                  {url}
                </p>
              ))
            : "-"}
        </div>
      </li>
      <li>
        <label>{DIGITALCARD_LABEL.artistCertificateFileName}</label>
        <div className={S["value"]}>
          {artistCertificateFileName.length ? (
            artistCertificateFileName.map((fileName: string, index: number) => (
              <p key={`${fileName}_${index}`} className={S["list"]}>
                [작가] {fileName}
              </p>
            ))
          ) : (
            <p className={S["list"]}>[작가] -</p>
          )}
          {workProofFileName.length ? (
            workProofFileName.map((fileName: string, index: number) => (
              <p key={`${fileName}_${index}`} className={S["list"]}>
                [작품] {fileName}
              </p>
            ))
          ) : (
            <p className={S["list"]}>[작품] -</p>
          )}
        </div>
      </li>
      <li>
        <label>{DIGITALCARD_LABEL.workIndexImageFileName}</label>
        <div className={S["value"]}>
          <p>{workIndexImageFileName || "-"}</p>
        </div>
      </li>
      <li>
        <label>{DIGITALCARD_LABEL.remarkText}</label>
        <div className={S["value"]}>
          <p>{remarkText || "-"}</p>
        </div>
      </li>
      <li>
        <label>{DIGITALCARD_LABEL.remarkImageFileName}</label>
        <div className={S["value"]}>
          {remarkImageFileName.length
            ? remarkImageFileName.map((name: string, index: number) => (
                <p key={`${name}_${index}`}>{name}</p>
              ))
            : "-"}
        </div>
      </li>
    </ul>
  );
};

export default CardInfo;

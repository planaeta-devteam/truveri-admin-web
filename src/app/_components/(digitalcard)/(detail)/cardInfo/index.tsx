"use client";

import S from "./styles.module.scss";
import { useQuery } from "@tanstack/react-query";
import APIS from "@/utils/apis";
import { getDigitalCardExtra } from "@/service/photocard";
import useDataPageLoading from "@/hooks/useDataPageLoading";
import { DIGITALCARD_LABEL } from "@/constants/digitalcard";
import NoData from "../noData";

import { CheckBoxIcon } from "@icons/index";
import useShareSelectStore from "@/store/useShareSelectStore";

interface Props {
  id: number;
}
const CardInfo = ({ id }: Props) => {
  const { shareType, checkedStatus, handleChecked } = useShareSelectStore();
  const { data, isLoading, isError } = useQuery({
    queryKey: [APIS.DIGITALCARD_EXTRA.queryKey, id],
    queryFn: () => getDigitalCardExtra(id),
  });
  useDataPageLoading(isLoading);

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
    noteText,
  } = data;

  const isShare = !!shareType;

  return (
    <ul className={S["info"]}>
      <li>
        <label>
          {isShare && (
            <CheckBox
              isActive={checkedStatus?.artworkImageAdditional}
              handleChecked={() => handleChecked("artworkImageAdditional")}
              disabled={!additionalMediaFileNames.length}
            />
          )}
          {DIGITALCARD_LABEL.additionalMediaFileNames}
        </label>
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
        <label>
          {isShare && (
            <CheckBox
              isActive={checkedStatus?.artworkVideo}
              handleChecked={() => handleChecked("artworkVideo")}
              disabled={!artWorkVideo.length}
            />
          )}
          {DIGITALCARD_LABEL.artWorkVideo}
        </label>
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
        <label>
          {isShare && (
            <CheckBox
              isActive={checkedStatus?.authenticityGuarantee}
              handleChecked={() => handleChecked("authenticityGuarantee")}
              disabled={!workProofFileName.length}
            />
          )}
          {DIGITALCARD_LABEL.workProofFileName}
        </label>
        <div className={S["value"]}>
          {workProofFileName.length ? (
            workProofFileName.map((fileName: string, index: number) => (
              <p key={`${fileName}_${index}`} className={S["list"]}>
                {fileName}
              </p>
            ))
          ) : (
            <p className={S["list"]}>-</p>
          )}
        </div>
      </li>
      <li>
        <label>
          {isShare && (
            <CheckBox
              isActive={checkedStatus?.artworkInsurance}
              handleChecked={() => handleChecked("artworkInsurance")}
              disabled={!artistCertificateFileName.length}
            />
          )}
          {DIGITALCARD_LABEL.artistCertificateFileName}
        </label>
        <div className={S["value"]}>
          {artistCertificateFileName.length ? (
            artistCertificateFileName.map((fileName: string, index: number) => (
              <p key={`${fileName}_${index}`} className={S["list"]}>
                {fileName}
              </p>
            ))
          ) : (
            <p className={S["list"]}>-</p>
          )}
        </div>
      </li>
      <li>
        <label>
          {isShare && (
            <CheckBox
              isActive={checkedStatus?.artworkInvoice}
              handleChecked={() => handleChecked("artworkInvoice")}
              disabled={!workIndexImageFileName}
            />
          )}
          {DIGITALCARD_LABEL.workIndexImageFileName}
        </label>
        <div className={S["value"]}>
          <p>{workIndexImageFileName || "-"}</p>
        </div>
      </li>
      <li>
        <label>
          {isShare && (
            <CheckBox
              isActive={checkedStatus?.storageLocation}
              handleChecked={() => handleChecked("storageLocation")}
              disabled={!remarkText}
            />
          )}
          {DIGITALCARD_LABEL.remarkText}
        </label>
        <div className={S["value"]}>
          <p>{remarkText || "-"}</p>
        </div>
      </li>
      <li>
        <label>
          {isShare && (
            <CheckBox
              isActive={checkedStatus?.artworkReceipt}
              handleChecked={() => handleChecked("artworkReceipt")}
              disabled={!remarkImageFileName.length}
            />
          )}
          {DIGITALCARD_LABEL.remarkImageFileName}
        </label>
        <div className={S["value"]}>
          {remarkImageFileName.length
            ? remarkImageFileName.map((name: string, index: number) => (
                <p key={`${name}_${index}`}>{name}</p>
              ))
            : "-"}
        </div>
      </li>
      <li>
        <label>
          {isShare && (
            <CheckBox
              isActive={checkedStatus?.note}
              handleChecked={() => handleChecked("note")}
              disabled={!remarkImageFileName.length}
            />
          )}
          {DIGITALCARD_LABEL.noteText}
        </label>
        <div className={S["value"]}>
          <p>{noteText || "-"}</p>
        </div>
      </li>
    </ul>
  );
};

export default CardInfo;

const CheckBox = ({
  isActive,
  disabled,
  handleChecked,
}: {
  isActive: boolean;
  disabled?: boolean;
  handleChecked: () => void;
}) => {
  return (
    <button
      className={`${S["checkbox"]} ${isActive ? S["active"] : ""}`}
      onClick={() => handleChecked()}
      disabled={disabled}
    >
      <CheckBoxIcon />
    </button>
  );
};

"use client";

import S from "./styles.module.scss";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import APIS from "@/utils/apis";
import {
  GetDigitalCardDetailType,
  ShareType,
  deleteDigitalCard,
  getDigitalCardDetail,
  getHTMLToIntrodution,
  updateCheckStatus,
} from "@/service/photocard";
import { formatDateTime } from "@/utils/format";
import React, { ReactNode } from "react";
import useDataPageLoading from "@/hooks/useDataPageLoading";
import NoData from "../noData";
import { DIGITALCARD_INFO, ECHO_NAME } from "@/constants/digitalcard";
import { Button, Modal } from "@/app/_components/common";
import { useRouter } from "next/navigation";
import DndImgPreview from "@/app/_components/common/dndImgPreview";

import { CheckBoxIcon } from "@icons/index";
import useShareSelectStore, {
  CheckStatusFormType,
} from "@/store/useShareSelectStore";
import useLoadingStore from "@/store/useLoadingStore";
import { buildDigitalcardLabel } from "@/utils/digitalCard/label";

interface Props {
  id: number;
}
const DetailInfo = ({ id }: Props) => {
  const router = useRouter();
  const qc = useQueryClient();

  const {
    shareType,
    resetChecked,
    setShareType,
    handleChecked,
    checkedStatus,
    handlePreview,
  } = useShareSelectStore();

  const isShare = !!shareType;

  const { data, isLoading, isError } = useQuery({
    queryKey: [APIS.DIGITALCARD_DETAIL.queryKey, id],
    queryFn: () => getDigitalCardDetail(id),
  });

  const setIsLoading = useLoadingStore().setIsLoading;

  const { mutate: deleteMutate } = useMutation({
    mutationFn: (id: number) => deleteDigitalCard(id),
    onSuccess: () => {
      router.push("/digitalcard");
    },
  });

  const { mutate: checkedMutate } = useMutation({
    mutationFn: ({
      data,
      type,
    }: {
      data: CheckStatusFormType;
      type: ShareType;
    }) => updateCheckStatus(id, data, type),
    onSuccess: async (d, v) => {
      const type = v.type;
      setIsLoading(true);
      qc.refetchQueries({
        queryKey: ["shareCheckStatus", id, type],
      });
      if (type === "STATEMENT") {
        const pdfData = await getHTMLToIntrodution(id);
        handlePreview({
          type,
          title: data?.title,
          previewUrl: pdfData.embeddedUrl,
          sharedUrl: pdfData.sharedUrl,
        });
      } else {
        buildDigitalcardLabel(id, data?.title);
        // 캔버스로 이미지 작업
      }
    },
    onSettled: () => {
      setShareType();
      setIsLoading(false);
    },
  });

  useDataPageLoading(isLoading);

  const setView = (key: keyof GetDigitalCardDetailType) => {
    const val = data?.[key];
    const label = DIGITALCARD_INFO[key];

    if (!val) return;

    switch (key) {
      case "loginId":
        return (
          <ListItem
            label={label}
            content={<p>{typeof val === "string" ? val : val.join(",")}</p>}
          />
        );
      case "createdAt":
        const formattedDate = formatDateTime(val as string);
        return (
          <ListItem
            label={label}
            content={
              <p>
                {formattedDate.formattedDate +
                  " " +
                  formattedDate.formattedTime}
              </p>
            }
          />
        );
      case "thumbnailImageUrl":
        const img = val as string;
        return (
          <DndImgPreview
            zoomImg={data["originalImageUrl"]}
            img={img}
            readonly
          />
        );
      case "title":
        const titleEn = data?.titleEn;
        const titleEtc = data?.titleEtc;
        return (
          <ListItem
            checked={isShare ? checkedStatus?.title : undefined}
            disabled={!val}
            handleChecked={() => handleChecked("title")}
            label={label}
            content={
              <p>
                {val}
                <span>/</span>
                {titleEn || "-"}
                <span>/</span>
                {titleEtc || "-"}
              </p>
            }
          />
        );
      case "artistName":
        return (
          <ListItem
            checked={isShare ? checkedStatus?.artist : undefined}
            label={label}
            handleChecked={() => handleChecked("artist")}
            content={<p>{val.join(",")}</p>}
          />
        );
      case "echoName":
        return (
          <ListItem
            checked={isShare ? checkedStatus?.artType : undefined}
            label={label}
            handleChecked={() => handleChecked("artType")}
            content={<p>{ECHO_NAME[val as keyof typeof ECHO_NAME]}</p>}
          />
        );
      case "material":
      case "size":
      case "productionYear":
        return (
          <ListItem
            checked={isShare ? checkedStatus?.[key] : undefined}
            label={label}
            handleChecked={() => handleChecked(key)}
            content={<p>{val}</p>}
          />
        );
      default:
        return;
    }
  };

  const handleDelete = () => {
    Modal.confirm({
      title: "디지털카드 삭제",
      content: "정말 삭제하시겠습니까?",
      onConfirm: () => {
        deleteMutate(id);
      },
    });
  };

  return isLoading ? (
    <div>Loading ...</div>
  ) : isError ? (
    <NoData txt="잠시 후 다시 시도해주세요" />
  ) : !data ? (
    <NoData txt="데이터가 없습니다" />
  ) : (
    <>
      <div className={S["titleWrap"]}>
        <h3 className={S["title"]}>필수정보</h3>
      </div>

      <div className={S["infoWrap"]}>
        <ul className={S["info"]}>
          {(
            Object.keys(DIGITALCARD_INFO) as Array<
              keyof GetDigitalCardDetailType
            >
          ).map((key) => (
            <li key={key}>{setView(key)}</li>
          ))}
        </ul>

        <div className={S["handler"]}>
          {shareType ? (
            <div className={S["handler-wrap"]}>
              <Button
                type="LINE"
                color="ERROR"
                text="취소"
                onClick={() => resetChecked()}
              />
              <Button
                type="LINE"
                text="생성"
                onClick={() =>
                  checkedMutate({ data: checkedStatus, type: shareType })
                }
              />
            </div>
          ) : (
            <div className={S["handler-wrap"]}>
              <Button
                type="LINE"
                color="ERROR"
                text="삭제"
                onClick={handleDelete}
              />
              <Button
                type="LINE"
                text="수정"
                onClick={() => router.push(`/digitalcard/modify/${id}`)}
              />
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default DetailInfo;

const ListItem = ({
  checked,
  disabled,
  handleChecked,
  label,
  content,
}: {
  checked?: boolean;
  disabled?: boolean;
  handleChecked?: () => void;
  label: keyof typeof DIGITALCARD_INFO;
  content: ReactNode;
}) => {
  return (
    <>
      <label>
        {typeof checked === "boolean" && (
          <button
            className={`${S["checkbox"]} ${checked ? S["active"] : ""}`}
            onClick={() =>
              handleChecked && !disabled ? handleChecked() : undefined
            }
            disabled={disabled}
          >
            <CheckBoxIcon />
          </button>
        )}
        {label}
      </label>
      {content}
    </>
  );
};

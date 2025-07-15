"use client";

import S from "./styles.module.scss";
import { useMutation, useQuery } from "@tanstack/react-query";
import APIS from "@/utils/apis";
import {
  GetDigitalCardDetailType,
  deleteDigitalCard,
  getDigitalCardDetail,
} from "@/service/photocard";
import { formatDateTime } from "@/utils/format";
import React from "react";
import useDataPageLoading from "@/hooks/useDataPageLoading";
import NoData from "../noData";
import {
  DIGITALCARD_INFO,
  DigitalCardField,
  ECHO_NAME,
} from "@/constants/digitalcard";
import { Button, Modal } from "@/app/_components/common";
import { useRouter } from "next/navigation";
import DndImgPreview from "@/app/_components/common/dndImgPreview";

interface Props {
  id: number;
}
const DetailInfo = ({ id }: Props) => {
  const router = useRouter();

  const { data, isLoading, isError } = useQuery({
    queryKey: [APIS.DIGITALCARD_DETAIL.queryKey, id],
    queryFn: () => getDigitalCardDetail(id),
  });

  const { mutate: deleteMutate } = useMutation({
    mutationFn: (id: number) => deleteDigitalCard(id),
    onSuccess: () => {
      router.push("/digitalcard");
    },
  });

  useDataPageLoading(isLoading);

  const setView = (key: keyof GetDigitalCardDetailType) => {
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
      const img = val as string;
      return (
        <DndImgPreview zoomImg={data["originalImageUrl"]} img={img} readonly />
      );
    }

    if (key === "title") {
      const titleEn = data?.titleEn;
      const titleEtc = data?.titleEtc;
      return (
        <li>
          <label>{DIGITALCARD_INFO[key]}</label>
          <p>
            {val}
            <span>/</span>
            {titleEn || "-"}
            <span>/</span>
            {titleEtc || "-"}
          </p>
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
      <h3 className={S["title"]}>필수정보</h3>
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
        <div className={S["handler"]}>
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
      </div>
    </>
  );
};

export default DetailInfo;

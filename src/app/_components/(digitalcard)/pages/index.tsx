"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import S from "./styles.module.scss";
import DetailInfo from "@/app/_components/(digitalcard)/(detail)/info";
import CardInfo from "@/app/_components/(digitalcard)/(detail)/cardInfo";
import ModifyHistory from "@/app/_components/(digitalcard)/(detail)/modifyHistory";
import OpenRequest from "@/app/_components/(digitalcard)/(detail)/openRequest";
import { DIGITALCARD_DETAIL_TAB } from "@/constants/menu";
import {
  ArtLaberIcon,
  DownIcon,
  IntrodutionIcon,
  ShareIcon,
} from "@icons/index";
import useShareSelectStore from "@/store/useShareSelectStore";
import { PageTitle } from "../../common";
import { useRouter } from "next/navigation";
import { ShareType, getHTMLToLabel } from "@/service/photocard";
import Folder from "../(detail)/folder";
import StickerModal from "../(detail)/modal/stickerModal";
import useLoadingStore from "@/store/useLoadingStore";

const PreviewModal = dynamic(() => import("../(detail)/modal/previewModal"), {
  ssr: false,
});

const setTitleAndHintByShareType = (shareType: ShareType | undefined) => {
  switch (shareType) {
    case "STATEMENT":
      return {
        title: "작품소개서 생성",
        hint: "작품소개서에 들어갈 내용(필수/추가정보)을 선택해주세요.",
      };
    case "CARD":
      return {
        title: "작품라벨 생성",
        hint: "작품라벨에 들어갈 내용(필수/추가정보)을 선택해주세요.",
      };
    default:
      return {
        title: "디지털카드 상세 정보",
        hint: "",
      };
  }
};
const tabList = Object.entries(DIGITALCARD_DETAIL_TAB);
interface Props {
  id: number;
  nowTab: string;
}
const DigitalcardPage = ({ id, nowTab }: Props) => {
  const router = useRouter();
  const leftRef = useRef<HTMLDivElement>(null);
  const rightRef = useRef<HTMLDivElement>(null);
  const {
    isPreview,
    isSticker,
    shareType,
    setShareType,
    setSticker,
    resetChecked,
    handlePreview,
  } = useShareSelectStore();

  useLayoutEffect(() => {
    if (leftRef.current && rightRef.current) {
      rightRef.current.style.height = `${leftRef.current.offsetHeight}px`;
    }
  }, [leftRef.current?.clientHeight, id]);

  useEffect(() => {
    return () => {
      resetChecked();
    };
  }, []);

  const { title, hint } = setTitleAndHintByShareType(shareType);

  return (
    <>
      {isPreview && <PreviewModal />}
      {isSticker && <StickerModal />}
      <PageTitle title={title}>
        <div className={S["handler"]}>
          {!shareType ? (
            <>
              <button
                type="button"
                onClick={() => {
                  setShareType({ shareType: "STATEMENT", digitalCardId: id });
                  if (nowTab !== "ADDED") {
                    router.replace(`/digitalcard/detail/${id}?tab=ADDED`);
                  }
                }}
              >
                <IntrodutionIcon /> 작품소개서 생성
              </button>
              <span>|</span>
              <button
                type="button"
                onClick={async () => {
                  useLoadingStore.getState().setIsLoading(true);

                  const data = await getHTMLToLabel(id);

                  handlePreview({
                    type: "CARD",
                    title: `작품라벨_${id}`,
                    previewUrl: data.embeddedUrl,
                  });

                  useLoadingStore.getState().setIsLoading(false);
                }}
              >
                <ArtLaberIcon /> 작품라벨 생성
              </button>
              <span>|</span>
              <button
                type="button"
                onClick={() => {
                  setSticker(id);
                  if (nowTab !== "ADDED") {
                    router.replace(`/digitalcard/detail/${id}?tab=ADDED`);
                  }
                }}
              >
                <DownIcon /> 스티커 생성
              </button>
            </>
          ) : (
            <>
              <button
                type="button"
                onClick={() => {
                  setShareType();
                }}
              >
                <ShareIcon /> 상세정보 돌아가기
              </button>
              <p className={S["share-hint"]}>{hint}</p>
            </>
          )}
        </div>
      </PageTitle>
      <div className={S["container"]}>
        <div className={S["left"]} ref={leftRef}>
          <DetailInfo id={id} />
        </div>
        <div className={S["right"]} ref={rightRef}>
          <div className={S["tabbar"]}>
            {tabList.map(([key, label]) => (
              <Link
                key={key}
                className={`${S["tab"]} ${nowTab === key ? S["active"] : ""}`}
                href={`/digitalcard/detail/${id}?tab=${key}`}
                replace={true}
              >
                {label}
              </Link>
            ))}
          </div>
          <div className={S["tabView"]}>
            {nowTab === "ADDED" && <CardInfo id={id} />}
            {nowTab === "HISTORY" && <ModifyHistory id={id} />}
            {nowTab === "REQUEST" && <OpenRequest id={id} />}
            {nowTab === "FOLDER" && <Folder id={id} nowTab={nowTab} />}
          </div>
        </div>
      </div>
    </>
  );
};

export default DigitalcardPage;

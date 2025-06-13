"use client";

import S from "./styles.module.scss";
import DetailInfo from "@/app/_components/(digitalcard)/(detail)/info";
import CardInfo from "@/app/_components/(digitalcard)/(detail)/cardInfo";
import Link from "next/link";
import ModifyHistory from "@/app/_components/(digitalcard)/(detail)/modifyHistory";
import OpenRequest from "@/app/_components/(digitalcard)/(detail)/openRequest";
import { useLayoutEffect, useRef } from "react";
import { DIGITALCARD_DETAIL_TAB } from "@/constants/menu";

const tabList = Object.entries(DIGITALCARD_DETAIL_TAB);
interface Props {
  id: number;
  nowTab: string;
}
const DigitalcardPage = ({ id, nowTab }: Props) => {
  const leftRef = useRef<HTMLDivElement>(null);
  const rightRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (leftRef.current && rightRef.current) {
      rightRef.current.style.height = `${leftRef.current.offsetHeight}px`;
    }
  }, [leftRef.current?.clientHeight, id]);

  return (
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
        </div>
      </div>
    </div>
  );
};

export default DigitalcardPage;

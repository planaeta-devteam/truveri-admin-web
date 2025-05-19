"use client";

import S from "./styles.module.scss";
import DetailInfo from "@/app/_components/(digitalcard)/(detail)/info";
import CardInfo from "@/app/_components/(digitalcard)/(detail)/cardInfo";
import Link from "next/link";
import ModifyHistory from "@/app/_components/(digitalcard)/(detail)/modifyHistory";
import OpenRequest from "@/app/_components/(digitalcard)/(detail)/openRequest";
import { DIGITALCARD_DETAIL_TAB } from "@/constants/filter";
import { useLayoutEffect, useRef } from "react";

interface Props {
  id: string;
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
          {DIGITALCARD_DETAIL_TAB.map((tab) => (
            <Link
              key={tab.id}
              className={`${S["tab"]} ${nowTab === tab.id ? S["active"] : ""}`}
              href={`/digitalcard/${id}?tab=${tab.id}`}
              replace={true}
            >
              {tab.name}
            </Link>
          ))}
        </div>
        <div className={S["tabView"]}>
          {nowTab === "added" && <CardInfo id={id} />}
          {nowTab === "history" && <ModifyHistory id={id} />}
          {nowTab === "request" && <OpenRequest id={id} />}
        </div>
      </div>
    </div>
  );
};

export default DigitalcardPage;

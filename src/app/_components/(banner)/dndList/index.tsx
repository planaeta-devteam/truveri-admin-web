"use client";

import {
  DndContext,
  DragEndEvent,
  KeyboardSensor,
  PointerSensor,
  closestCenter,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import { arrayMove, sortableKeyboardCoordinates } from "@dnd-kit/sortable";

import { useState } from "react";
import DndTable from "../../common/dndTable";
import { TableColumnsType } from "@/types/table";
import Image from "next/image";
import Link from "next/link";
import { Modal } from "../../common/modal";

const bannerList = [
  {
    id: 10,
    thumbnail:
      "https://kiosk-dev-s3.s3.ap-northeast-2.amazonaws.com/nominated-back-photo/18/2025_03_27_NominatedBack_00_40_44_044",
    bannerTitle:
      "배너명 1 길게 길게길게 길게 기이이이일게에에에에에에 길게 길게길게 길게 기이이이일게에에에에에에",
    link: "www.naver.com",
  },
  {
    id: 12,
    thumbnail:
      "https://kiosk-dev-s3.s3.ap-northeast-2.amazonaws.com/nominated-back-photo/18/2025_03_27_NominatedBack_00_40_44_044",
    bannerTitle:
      "배너명 2 길게 길게길게 길게 기이이이일게에에에에에에 길게 길게길게 길게 기이이이일게에에에에에에",
    link: "",
  },
  {
    id: 13,
    thumbnail:
      "https://kiosk-dev-s3.s3.ap-northeast-2.amazonaws.com/nominated-back-photo/18/2025_03_27_NominatedBack_00_40_44_044",
    bannerTitle:
      "배너명 3 길게 길게길게 길게 기이이이일게에에에에에에 길게 길게길게 길게 기이이이일게에에에에에에",
    link: "",
  },
  {
    id: 14,
    thumbnail:
      "https://kiosk-dev-s3.s3.ap-northeast-2.amazonaws.com/nominated-back-photo/18/2025_03_27_NominatedBack_00_40_44_044",
    bannerTitle:
      "배너명 4 길게 길게길게 길게 기이이이일게에에에에에에 길게 길게길게 길게 기이이이일게에에에에에에",
    link: "",
  },
  {
    id: 15,
    thumbnail:
      "https://kiosk-dev-s3.s3.ap-northeast-2.amazonaws.com/nominated-back-photo/18/2025_03_27_NominatedBack_00_40_44_044",
    bannerTitle:
      "배너명 5 길게 길게길게 길게 기이이이일게에에에에에에 길게 길게길게 길게 기이이이일게에에에에에에",
    link: "",
  },
];

const DndList = () => {
  const [items, setItems] = useState(bannerList);
  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event;

    if (active.id !== over?.id) {
      setItems((items) => {
        const oldIndex = items.findIndex((item) => item.id === active.id);
        const newIndex = items.findIndex((item) => item.id === over?.id);

        return arrayMove(items, oldIndex, newIndex);
      });
    }
  }

  const columns: TableColumnsType<(typeof items)[0]>[] = [
    {
      header: "노출",
      key: "id",
      width: "80px",
      render: (_row, index) => <span style={{ fontSize: "30px" }}>≣</span>,
    },
    {
      header: "썸네일",
      key: "thumbnail",
      width: "120px",
      render: (_row, index) => (
        <div
          style={{
            position: "relative",
            width: "80px",
            aspectRatio: "3/4",
            height: "auto",
            margin: "auto",
          }}
        >
          <Image
            src={_row.thumbnail}
            alt={_row.bannerTitle}
            fill
            style={{ objectFit: "cover" }}
          />
        </div>
      ),
    },
    {
      header: "배너명",
      key: "bannerTitle",
      width: "200px",
      render: (_row, index) => <span>{_row.bannerTitle}</span>,
    },
    {
      header: "배너링크",
      key: "link",
      width: "200px",
      render: (_row, index) => {
        const urlRegex = /^https?:\/\//;
        const href = _row.link;
        const finalLink = urlRegex.test(href) ? href : `https://${href}`;
        return !!_row.link ? (
          <button onClick={() => window.open(href, "_blank")}>{href}</button>
        ) : (
          // <Link href={finalLink} target="_blank">
          //   {finalLink}
          // </Link>
          "-"
        );
      },
    },
    {
      header: "관리",
      key: "id",
      width: "140px",
      render: (_row, index) => (
        <>
          <Link href={`/banner/modify/${_row.id}`}>수정</Link>|
          <button
            onClick={() =>
              Modal.confirm({
                title: "배너를 삭제합니다.",
                confirmBtn: "삭제",
                onConfirm: () => {
                  // 1. 배너 삭제
                  // 2. 리스트 mutation
                  console.log("삭제 완료");
                },
              })
            }
          >
            삭제
          </button>
        </>
      ),
    },
  ];

  return (
    <DndTable columns={columns} data={items} handleDragEnd={handleDragEnd} />
  );
};

export default DndList;

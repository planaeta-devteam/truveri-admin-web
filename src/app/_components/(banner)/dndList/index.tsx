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

    console.log("event::", event);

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
      render: (_row, index) => <span style={{ fontSize: "30px" }}>≣</span>,
    },
    {
      header: "썸네일",
      key: "thumbnail",
      render: (_row, index) => (
        <div
          style={{
            position: "relative",
            aspectRatio: "3/4",
            width: "70px",
            height: "auto",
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
      // width: "200px",
      render: (_row, index) =>
        !!_row.link ? <Link href={_row.link}>{_row.link}</Link> : "-",
    },
    {
      header: "관리",
      key: "id",
      width: "200px",
      render: (_row, index) => (
        <>
          <Link href={`/banner/modify/${_row.id}`}>수정</Link>|
          <button onClick={() => alert(`${_row.id} 삭제하시겠습니까?`)}>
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
